import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:zolynski_kit/zolynski_kit.dart';

const _kit = KitTheme(
  ink: Colors.black,
  muted: Colors.black54,
  card: Colors.white,
  brand: Colors.indigo,
  brandInk: Colors.white,
  brandSoft: Colors.black12,
  glass: Colors.white70,
  glassEdge: Colors.white54,
  shadow: [],
  shadowFloating: [BoxShadow(blurRadius: 20)],
);

Widget _app(Widget page, {Widget? below}) => MaterialApp(
  theme: ThemeData(extensions: const [_kit]),
  builder: (context, child) => MediaQuery(
    data: MediaQuery.of(context).copyWith(padding: const EdgeInsets.only(top: 24)),
    child: child!,
  ),
  home: Scaffold(body: page, bottomNavigationBar: below, extendBody: true),
);

Widget _list({Key? key, void Function(int)? onTap}) => Builder(
  builder: (context) => ListView.builder(
    key: key,
    padding: EdgeInsets.zero.underBar(context),
    itemExtent: 50,
    itemCount: 60,
    itemBuilder: (_, i) => GestureDetector(
      behavior: HitTestBehavior.opaque,
      onTap: () => onTap?.call(i),
      child: Text('row $i'),
    ),
  ),
);

final _glass = find.byType(BackdropFilter);

void main() {
  testWidgets('the page begins below the bar, and goes under glass', (tester) async {
    await tester.pumpWidget(
      _app(
        BarPage(
          bar: const TitleBar(title: 'All'),
          child: _list(),
        ),
      ),
    );
    await tester.pumpAndSettle();
    // The status bar, then the bar.
    expect(tester.getTopLeft(find.text('row 0')).dy, 24 + 66);
    expect(_glass, findsNothing);

    await tester.drag(find.byType(ListView), const Offset(0, -100));
    await tester.pumpAndSettle();
    expect(_glass, findsOneWidget);
    expect(tester.getRect(_glass), const Rect.fromLTWH(0, 0, 800, 90));
    expect(tester.getTopLeft(find.text('row 1')).dy, lessThan(90));

    await tester.drag(find.byType(ListView), const Offset(0, 300));
    await tester.pumpAndSettle();
    expect(_glass, findsNothing);
  });

  testWidgets('what is under the bar is not pressed through it', (tester) async {
    final pressed = <int>[];
    await tester.pumpWidget(
      _app(
        BarPage(
          bar: const TitleBar(title: 'All'),
          child: _list(onTap: pressed.add),
        ),
      ),
    );
    await tester.drag(find.byType(ListView), const Offset(0, -100));
    await tester.pumpAndSettle();
    await tester.tapAt(const Offset(500, 50));
    expect(pressed, isEmpty);
    await tester.tapAt(const Offset(500, 120));
    expect(pressed, hasLength(1));
  });

  testWidgets('it is glass from the start over a list that is not at its top', (tester) async {
    final scroll = ScrollController(initialScrollOffset: 400);
    addTearDown(scroll.dispose);
    await tester.pumpWidget(
      _app(
        BarPage(
          bar: const TitleBar(title: 'Day'),
          child: SingleChildScrollView(controller: scroll, child: const SizedBox(height: 3000)),
        ),
      ),
    );
    await tester.pumpAndSettle();
    expect(_glass, findsOneWidget);
  });

  testWidgets('a bar in a bar: one glass, behind both', (tester) async {
    await tester.pumpWidget(
      _app(
        BarPage(
          glass: false,
          bar: const TitleBar(title: 'Week'),
          child: PageView(
            children: [BarPage(bar: const SizedBox(height: 40), child: _list())],
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
    expect(tester.getTopLeft(find.text('row 0')).dy, 24 + 66 + 40);
    await tester.drag(find.byType(ListView), const Offset(0, -100));
    await tester.pumpAndSettle();
    expect(tester.getRect(_glass), const Rect.fromLTWH(0, 0, 800, 130));
  });

  testWidgets('a field that scrolls in the page does not make the bar glass', (tester) async {
    final text = TextEditingController(text: 'line\n' * 40);
    addTearDown(text.dispose);
    await tester.pumpWidget(
      _app(
        BarPage(
          bar: const TitleBar(title: 'Note'),
          child: Builder(
            builder: (context) => ListView(
              padding: EdgeInsets.zero.underBar(context),
              children: [SizedBox(height: 200, child: TextField(controller: text, maxLines: 5))],
            ),
          ),
        ),
      ),
    );
    await tester.drag(find.byType(TextField), const Offset(0, -60));
    await tester.pumpAndSettle();
    expect(_glass, findsNothing);
  });

  testWidgets('a long title gives way to the buttons, also in large type', (tester) async {
    tester.view.physicalSize = const Size(360, 700);
    tester.view.devicePixelRatio = 1;
    tester.platformDispatcher.textScaleFactorTestValue = 1.6;
    addTearDown(tester.view.reset);
    addTearDown(tester.platformDispatcher.clearTextScaleFactorTestValue);
    final buttons = [
      for (final icon in [Icons.swap_vert, Icons.search, Icons.menu])
        Plate(icon: icon, label: '$icon', onTap: () {}),
    ];
    const long = 'The neighbours of the third floor and the garden';
    await tester.pumpWidget(
      _app(
        Column(
          children: [
            TitleBar(title: long, below: 'Week 2', actions: buttons),
            TitleBar(title: long, leading: const PlateLeading(), actions: buttons),
          ],
        ),
      ),
    );
    expect(tester.takeException(), isNull);
    expect(tester.getRect(find.byType(Plate).last).right, 360 - TitleBar.margin);
    expect(tester.getSize(find.byType(PlateLeading)), const Size.square(Plate.size));
  });

  testWidgets('the bar below says where one is, and goes elsewhere', (tester) async {
    var (to, added) = (-1, false);
    await tester.pumpWidget(
      _app(
        const SizedBox.expand(),
        below: FloatingBar(
          places: const [(Icons.inbox, 'All'), (Icons.people, 'Friends')],
          on: 0,
          onSelect: (i) => to = i,
          addLabel: 'Add',
          onAdd: () => added = true,
        ),
      ),
    );
    await tester.tap(find.text('Friends'));
    await tester.tap(find.byTooltip('Add'));
    expect((to, added), (1, true));
    final pill = tester.getRect(_glass);
    expect((pill.left, pill.height, pill.bottom), (14, FloatingBar.height, 600 - 10));
  });

  testWidgets('an app that knows better says what is under the bar', (tester) async {
    await tester.pumpWidget(
      _app(
        const BarPage(
          under: true,
          bar: TitleBar(title: 'Notes'),
          child: SizedBox.expand(),
        ),
      ),
    );
    await tester.pumpAndSettle();
    expect(_glass, findsOneWidget);
  });
}
