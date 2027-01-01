import 'dart:ui';

import 'package:flutter/material.dart';

import 'bar_page.dart';
import 'theme.dart';

/// Where the app can go, on a pill of glass, and the + beside it. The page
/// scrolls under it: its [Scaffold] has `extendBody`.
class FloatingBar extends StatelessWidget {
  const FloatingBar({
    super.key,
    required this.places,
    required this.on,
    required this.onSelect,
    required this.addLabel,
    required this.onAdd,
  });

  final List<(IconData, String)> places;
  final int on;
  final ValueChanged<int> onSelect;
  final String addLabel;
  final VoidCallback onAdd;

  /// Of the pill and of the +, so that the two read as one control.
  static const height = 64.0;
  static const _round = BorderRadius.all(Radius.circular(height / 2));

  @override
  Widget build(BuildContext context) {
    final kit = KitTheme.of(context);
    return Padding(
      padding: EdgeInsets.fromLTRB(14, 0, 14, 10 + MediaQuery.paddingOf(context).bottom),
      child: SizedBox(
        height: height,
        child: Row(
          children: [
            Expanded(
              child: DecoratedBox(
                // Outside the clip, which would take the shadow away.
                decoration: BoxDecoration(borderRadius: _round, boxShadow: kit.shadowFloating),
                child: ClipRRect(
                  borderRadius: _round,
                  child: BackdropFilter(
                    filter: ImageFilter.blur(sigmaX: glassBlur, sigmaY: glassBlur),
                    child: Container(
                      padding: const EdgeInsets.all(6),
                      decoration: BoxDecoration(
                        color: kit.glass,
                        borderRadius: _round,
                        border: Border.all(color: kit.glassEdge),
                      ),
                      child: Row(
                        spacing: 4,
                        children: [
                          for (final (i, (icon, label)) in places.indexed)
                            Expanded(
                              child: _Place(
                                icon: icon,
                                label: label,
                                on: on == i,
                                onTap: () => onSelect(i),
                              ),
                            ),
                        ],
                      ),
                    ),
                  ),
                ),
              ),
            ),
            const SizedBox(width: 9),
            _Add(label: addLabel, onTap: onAdd),
          ],
        ),
      ),
    );
  }
}

class _Add extends StatelessWidget {
  const _Add({required this.label, required this.onTap});
  final String label;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final kit = KitTheme.of(context);
    return Tooltip(
      message: label,
      child: Semantics(
        button: true,
        label: label,
        child: DecoratedBox(
          decoration: BoxDecoration(shape: BoxShape.circle, boxShadow: kit.shadowFloating),
          child: Material(
            color: kit.brand,
            shape: const CircleBorder(),
            clipBehavior: Clip.antiAlias,
            child: InkWell(
              onTap: onTap,
              child: SizedBox.square(
                dimension: FloatingBar.height,
                child: Icon(Icons.add_rounded, size: 28, color: kit.brandInk),
              ),
            ),
          ),
        ),
      ),
    );
  }
}

class _Place extends StatelessWidget {
  const _Place({required this.icon, required this.label, required this.on, required this.onTap});
  final IconData icon;
  final String label;
  final bool on;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final kit = KitTheme.of(context);
    final color = on ? kit.brand : kit.muted;
    return Semantics(
      selected: on,
      button: true,
      child: Material(
        color: on ? kit.brandSoft : Colors.transparent,
        borderRadius: FloatingBar._round,
        child: InkWell(
          borderRadius: FloatingBar._round,
          onTap: onTap,
          child: Center(
            child: FittedBox(
              fit: BoxFit.scaleDown,
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Icon(icon, size: 21, color: color),
                  const SizedBox(height: 4),
                  Text(
                    label,
                    maxLines: 1,
                    style: TextStyle(
                      fontFamily: kit.fontFamily,
                      fontSize: 10.5,
                      height: 1.2,
                      letterSpacing: 0,
                      color: color,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}
