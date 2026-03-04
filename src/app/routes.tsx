import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { IntroductionPage } from "./pages/IntroductionPage";
import { TypesOfCSSPage } from "./pages/TypesOfCSSPage";
import { SelectorsPage } from "./pages/SelectorsPage";
import { ColorsPage } from "./pages/ColorsPage";
import { BackgroundPage } from "./pages/BackgroundPage";
import { BordersPage } from "./pages/BordersPage";
import { MarginPage } from "./pages/MarginPage";
import { PaddingPage } from "./pages/PaddingPage";
import { BoxModelPage } from "./pages/BoxModelPage";
import { WidthHeightPage } from "./pages/WidthHeightPage";
import { TextPage } from "./pages/TextPage";
import { FontsPage } from "./pages/FontsPage";
import { IconsPage } from "./pages/IconsPage";
import { LinksPage } from "./pages/LinksPage";
import { ListsPage } from "./pages/ListsPage";
import { TablesPage } from "./pages/TablesPage";
import { DisplayPage } from "./pages/DisplayPage";
import { PositionPage } from "./pages/PositionPage";
import { FloatPage } from "./pages/FloatPage";
import { FlexboxPage } from "./pages/FlexboxPage";
import { GridPage } from "./pages/GridPage";
import { ResponsivePage } from "./pages/ResponsivePage";
import { TransformsPage } from "./pages/TransformsPage";
import { TransitionsPage } from "./pages/TransitionsPage";
import { AnimationsPage } from "./pages/AnimationsPage";
import { VariablesPage } from "./pages/VariablesPage";
import { FunctionsPage } from "./pages/FunctionsPage";
import { FiltersPage } from "./pages/FiltersPage";
import { BestPracticesPage } from "./pages/BestPracticesPage";
import { UnitsPage } from "./pages/UnitsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: "introduction", Component: IntroductionPage },
      { path: "types", Component: TypesOfCSSPage },
      { path: "selectors", Component: SelectorsPage },
      { path: "colors", Component: ColorsPage },
      { path: "background", Component: BackgroundPage },
      { path: "borders", Component: BordersPage },
      { path: "margin", Component: MarginPage },
      { path: "padding", Component: PaddingPage },
      { path: "box-model", Component: BoxModelPage },
      { path: "width-height", Component: WidthHeightPage },
      { path: "text", Component: TextPage },
      { path: "fonts", Component: FontsPage },
      { path: "icons", Component: IconsPage },
      { path: "links", Component: LinksPage },
      { path: "lists", Component: ListsPage },
      { path: "tables", Component: TablesPage },
      { path: "display", Component: DisplayPage },
      { path: "position", Component: PositionPage },
      { path: "float", Component: FloatPage },
      { path: "flexbox", Component: FlexboxPage },
      { path: "grid", Component: GridPage },
      { path: "responsive", Component: ResponsivePage },
      { path: "transforms", Component: TransformsPage },
      { path: "transitions", Component: TransitionsPage },
      { path: "animations", Component: AnimationsPage },
      { path: "variables", Component: VariablesPage },
      { path: "functions", Component: FunctionsPage },
      { path: "filters", Component: FiltersPage },
      { path: "best-practices", Component: BestPracticesPage },
      { path: "units", Component: UnitsPage },
    ],
  },
]);