import 'dart:math';

import 'package:flutter/material.dart';

import 'plate.dart';
import 'theme.dart';

/// What a page is called, with what one can do there on its right: what changes
/// the list, then search, then the menu.
///
/// The large one is for the pages of the bottom bar. One with a [leading] is for
/// a page that was opened from another.
class TitleBar extends StatelessWidget {
  const TitleBar({
    super.key,
    required this.title,
    this.below,
    this.keepsBelow = false,
    this.count = 0,
    this.countLabel,
    this.leading,
    this.mark,
    this.actions = const [],
    bool? large,
  }) : large = large ?? leading == null;

  /// At the sides, unless the app's [KitTheme.margin] is another.
  static const margin = 18.0;

  final String title;

  /// A quiet line under the title.
  final String? below;

  /// Whether there is room for [below] while there is none, where it comes and
  /// goes and the page must not move.
  final bool keepsBelow;

  /// Nothing is shown for none.
  final int count;
  final String? countLabel;

  /// The way back, usually a [PlateLeading].
  final Widget? leading;

  /// Before the title, such as the colour of what the page is about.
  final Widget? mark;
  final List<Widget> actions;
  final bool large;

  @override
  Widget build(BuildContext context) {
    final kit = KitTheme.of(context);
    final text = MediaQuery.textScalerOf(context);
    final size = large ? 28.0 : 22.0;
    final name = Text.rich(
      TextSpan(
        text: title,
        children: [
          if (count > 0)
            TextSpan(
              text: '  $count',
              semanticsLabel: countLabel == null ? null : ', $countLabel',
              style: TextStyle(
                fontSize: 16,
                letterSpacing: 0,
                fontWeight: FontWeight.w600,
                color: kit.muted,
              ),
            ),
        ],
      ),
      maxLines: large ? 1 : 2,
      overflow: large ? null : TextOverflow.ellipsis,
      style: TextStyle(
        fontFamily: kit.fontFamily,
        fontSize: size,
        height: 1.2,
        fontWeight: FontWeight.w700,
        letterSpacing: large ? -0.8 : -0.4,
        color: kit.ink,
      ),
    );
    // Shrinks before it is cut off, where there is one line for it.
    Widget fitted(Widget child) =>
        FittedBox(fit: BoxFit.scaleDown, alignment: Alignment.centerLeft, child: child);
    final under = below ?? '';
    return Padding(
      padding: EdgeInsets.fromLTRB(kit.margin, 10, kit.margin, 12),
      child: ConstrainedBox(
        constraints: BoxConstraints(
          minHeight: max(
            Plate.size,
            keepsBelow ? (text.scale(size) * 1.2 + text.scale(13) * 1.3).ceilToDouble() : 0,
          ),
        ),
        child: Row(
          children: [
            if (leading case final leading?) ...[leading, const SizedBox(width: 12)],
            if (mark case final mark?) ...[mark, const SizedBox(width: 10)],
            Expanded(
              child: Column(
                mainAxisSize: MainAxisSize.min,
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Semantics(header: true, child: large ? fitted(name) : name),
                  if (under.isNotEmpty)
                    fitted(
                      Text(
                        under,
                        maxLines: 1,
                        style: TextStyle(
                          fontFamily: kit.fontFamily,
                          fontSize: 13,
                          height: 1.3,
                          letterSpacing: 0,
                          color: kit.muted,
                        ),
                      ),
                    ),
                ],
              ),
            ),
            for (final action in actions) ...[const SizedBox(width: 8), action],
          ],
        ),
      ),
    );
  }
}
