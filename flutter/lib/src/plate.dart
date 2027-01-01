import 'package:flutter/material.dart';

import 'theme.dart';

/// A button in a bar: a small card with an icon on it.
class Plate extends StatelessWidget {
  const Plate({
    super.key,
    required this.icon,
    required this.label,
    required this.onTap,
    this.on,
    this.onColour,
  });

  static const size = 44.0;
  static const radius = BorderRadius.all(Radius.circular(12));

  final IconData icon;

  /// Said, and shown to a long press.
  final String label;
  final VoidCallback? onTap;

  /// Null for one that is not switched on and off.
  final bool? on;
  final Color? onColour;

  @override
  Widget build(BuildContext context) {
    final kit = KitTheme.of(context);
    return Tooltip(
      message: label,
      child: Semantics(
        button: true,
        label: label,
        toggled: on,
        child: PlateCard(
          child: InkWell(
            onTap: onTap,
            child: SizedBox.square(
              dimension: size,
              child: Icon(icon, size: 20, color: on ?? false ? onColour ?? kit.brand : kit.ink),
            ),
          ),
        ),
      ),
    );
  }
}

/// The card of a [Plate].
class PlateCard extends StatelessWidget {
  const PlateCard({super.key, required this.child});
  final Widget child;

  @override
  Widget build(BuildContext context) {
    final kit = KitTheme.of(context);
    return DecoratedBox(
      decoration: BoxDecoration(borderRadius: Plate.radius, boxShadow: kit.shadow),
      child: Material(
        color: kit.card,
        shape: RoundedRectangleBorder(
          borderRadius: Plate.radius,
          side: switch (kit.ring) {
            final ring? => BorderSide(color: ring),
            null => BorderSide.none,
          },
        ),
        clipBehavior: Clip.antiAlias,
        child: child,
      ),
    );
  }
}

/// Flutter's own [BackButton] or [CloseButton], looking like a [Plate].
class PlateLeading extends StatelessWidget {
  const PlateLeading({super.key, this.child = const BackButton()});
  final Widget child;

  @override
  Widget build(BuildContext context) => PlateCard(
    child: SizedBox.square(
      dimension: Plate.size,
      child: ActionIconTheme(
        data: ActionIconThemeData(
          backButtonIconBuilder: (_) => const Icon(Icons.arrow_back_rounded),
          closeButtonIconBuilder: (_) => const Icon(Icons.close_rounded),
        ),
        child: IconButtonTheme(
          data: IconButtonThemeData(
            style: IconButton.styleFrom(
              foregroundColor: KitTheme.of(context).ink,
              iconSize: 20,
              padding: EdgeInsets.zero,
              minimumSize: const Size.square(Plate.size),
              tapTargetSize: MaterialTapTargetSize.shrinkWrap,
              shape: const RoundedRectangleBorder(borderRadius: Plate.radius),
            ),
          ),
          child: child,
        ),
      ),
    ),
  );
}
