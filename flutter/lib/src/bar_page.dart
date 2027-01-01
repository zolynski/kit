import 'dart:ui';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import 'theme.dart';

/// Of every glass, so that they look like the same one.
const glassBlur = 14.0;

/// A page with a bar that what scrolls goes under.
///
/// At the top of the page the bar is only what is written on it. Once something
/// has gone under it, it is glass.
///
/// The page is as high as all there is, and is told how much of it the bar covers
/// as the top of [MediaQuery.paddingOf]. What scrolls adds that to its own padding,
/// with [UnderBar.underBar]. What does not scroll goes into a [SafeArea].
///
/// One may be in another, where a part of the page has a bar of its own, such as
/// each page of a [PageView]. The inner glass then lies behind both bars, and the
/// outer one is told to have no [glass].
class BarPage extends StatefulWidget {
  const BarPage({super.key, required this.bar, required this.child, this.glass = true, this.under});

  final Widget bar;
  final Widget child;
  final bool glass;

  /// Whether something has gone under the bar, where the app knows that better than
  /// what scrolls on the page does, such as while one page is pulled over another.
  final bool? under;

  @override
  State<BarPage> createState() => _BarPageState();
}

class _BarPageState extends State<BarPage> {
  bool _under = false;

  bool _moved(ScrollMetrics metrics, BuildContext from) {
    if (widget.glass && metrics.axis == Axis.vertical && !_within(from)) {
      final under = metrics.extentBefore > 0.5;
      if (under != _under) setState(() => _under = under);
    }
    return false;
  }

  /// Whether it is a list, or a field of many lines, in what scrolls itself.
  static bool _within(BuildContext from) {
    var around = from.findAncestorStateOfType<ScrollableState>();
    while (around != null) {
      around = around.context.findAncestorStateOfType<ScrollableState>();
      if (around != null && axisDirectionToAxis(around.axisDirection) == Axis.vertical) return true;
    }
    return false;
  }

  @override
  Widget build(BuildContext context) {
    final media = MediaQuery.of(context);
    final dark = Theme.of(context).brightness == Brightness.dark;
    return AnnotatedRegion<SystemUiOverlayStyle>(
      value: (dark ? SystemUiOverlayStyle.light : SystemUiOverlayStyle.dark).copyWith(
        statusBarColor: Colors.transparent,
      ),
      child: CustomMultiChildLayout(
        delegate: _BarAndPage(),
        children: [
          LayoutId(
            id: _Part.page,
            child: NotificationListener<ScrollMetricsNotification>(
              onNotification: (now) => _moved(now.metrics, now.context),
              child: NotificationListener<ScrollUpdateNotification>(
                onNotification: (now) => _moved(now.metrics, now.context!),
                child: LayoutBuilder(
                  builder: (context, box) => MediaQuery(
                    data: media.copyWith(
                      padding: media.padding.copyWith(top: (box as _Room).covered),
                    ),
                    child: widget.child,
                  ),
                ),
              ),
            ),
          ),
          LayoutId(
            id: _Part.bar,
            child: Stack(
              children: [
                if (widget.glass) Positioned.fill(child: _Glass(on: widget.under ?? _under)),
                // Nothing that is under the bar is to be pressed through it.
                Listener(
                  behavior: HitTestBehavior.opaque,
                  child: Padding(
                    padding: EdgeInsets.only(top: media.padding.top),
                    child: MediaQuery.removePadding(
                      context: context,
                      removeTop: true,
                      // What is pressed on it needs something to draw that on.
                      child: Material(type: MaterialType.transparency, child: widget.bar),
                    ),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

extension UnderBar on EdgeInsets {
  /// With room at the top for the bar of the [BarPage] around [context].
  EdgeInsets underBar(BuildContext context) =>
      copyWith(top: top + MediaQuery.paddingOf(context).top);
}

enum _Part { bar, page }

/// What the page is laid out in, with how much of it the bar covers.
class _Room extends BoxConstraints {
  const _Room({required super.maxWidth, required super.maxHeight, required this.covered})
    : super(minWidth: maxWidth, minHeight: maxHeight);
  final double covered;

  @override
  bool operator ==(Object other) => super == other && other is _Room && other.covered == covered;

  @override
  int get hashCode => Object.hash(super.hashCode, covered);
}

class _BarAndPage extends MultiChildLayoutDelegate {
  @override
  void performLayout(Size size) {
    // As high as it wants to be, which for a column is no more than it needs.
    final bar = layoutChild(_Part.bar, BoxConstraints.tightFor(width: size.width));
    positionChild(_Part.bar, Offset.zero);
    layoutChild(
      _Part.page,
      _Room(maxWidth: size.width, maxHeight: size.height, covered: bar.height),
    );
    positionChild(_Part.page, Offset.zero);
  }

  @override
  bool shouldRelayout(_BarAndPage old) => false;
}

class _Glass extends StatelessWidget {
  const _Glass({required this.on});
  final bool on;

  @override
  Widget build(BuildContext context) {
    final kit = KitTheme.of(context);
    return IgnorePointer(
      child: TweenAnimationBuilder<double>(
        tween: Tween(end: on ? 1 : 0),
        duration: const Duration(milliseconds: 160),
        builder: (_, much, _) => much == 0
            ? const SizedBox.expand()
            : CustomPaint(
                painter: _ShadowBelow(kit.shadowFloating, much),
                child: ClipRect(
                  child: BackdropFilter(
                    filter: ImageFilter.blur(sigmaX: glassBlur * much, sigmaY: glassBlur * much),
                    child: ColoredBox(color: kit.glass.withValues(alpha: kit.glass.a * much)),
                  ),
                ),
              ),
      ),
    );
  }
}

/// The shadow of the bar, on the page below it and not behind its glass, which
/// over a whole width would be grey from it.
class _ShadowBelow extends CustomPainter {
  const _ShadowBelow(this.shadows, this.much);
  final List<BoxShadow> shadows;
  final double much;

  @override
  void paint(Canvas canvas, Size size) {
    canvas
      ..save()
      ..clipRect(Rect.fromLTWH(0, size.height, size.width, 100));
    for (final shadow in shadows) {
      // Beyond both sides, so that it does not fade towards them.
      final bar = (Offset.zero & size).shift(shadow.offset).inflate(shadow.spreadRadius);
      canvas.drawRect(
        Rect.fromLTRB(-100, bar.top, size.width + 100, bar.bottom),
        Paint()
          ..color = shadow.color.withValues(alpha: shadow.color.a * much)
          ..maskFilter = MaskFilter.blur(BlurStyle.normal, shadow.blurSigma),
      );
    }
    canvas.restore();
  }

  @override
  bool shouldRepaint(_ShadowBelow old) => old.much != much || old.shadows != shadows;
}
