import 'package:flutter/material.dart';

/// The app's own colours, as the bars need them. It goes among the `extensions`
/// of the app's [ThemeData].
@immutable
class KitTheme extends ThemeExtension<KitTheme> {
  const KitTheme({
    required this.ink,
    required this.muted,
    required this.card,
    required this.brand,
    required this.brandInk,
    required this.brandSoft,
    required this.glass,
    required this.glassEdge,
    required this.shadow,
    required this.shadowFloating,
    this.ring,
    this.fontFamily,
    this.margin = 18,
  });

  final Color ink;
  final Color muted;
  final Color card;
  final Color brand;
  final Color brandInk;
  final Color brandSoft;

  /// What floats over a page that scrolls under it, blurred, and its rim.
  final Color glass;
  final Color glassEdge;

  /// Of what lies on the page, and of what floats over it.
  final List<BoxShadow> shadow;
  final List<BoxShadow> shadowFloating;

  /// The edge of a button, for the dark, where a shadow does not show.
  final Color? ring;

  /// For an app whose text is otherwise set in another one.
  final String? fontFamily;

  /// At the sides of the top bar, the same as what is on the page keeps.
  final double margin;

  static KitTheme of(BuildContext context) => Theme.of(context).extension<KitTheme>()!;

  @override
  KitTheme copyWith() => this;

  @override
  KitTheme lerp(KitTheme? other, double t) => t < 0.5 ? this : (other ?? this);
}
