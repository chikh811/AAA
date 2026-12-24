import "@fontsource/shippori-mincho/500.css";
import "@fontsource-variable/noto-sans-jp";
import "./styles.css";

export const metadata = {
  title: "嘯月堂 | ソウォルダン — 韓国・蔚山のお菓子",
  description: "蔚山の梨を使ったケーキ、手作り羊羹、ナッツクッキー。韓国の茶菓子専門店、嘯月堂の代表商品と店舗をご紹介します。"
};

export default function Layout({children}) {
  return <html lang="ja"><body>{children}</body></html>;
}
