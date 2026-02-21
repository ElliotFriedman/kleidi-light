import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link
          href="https://fonts.googleapis.com/css2?family=Tomorrow:wght@300;500&family=Nunito+Sans:wght@300;400;600&display=swap"
          rel="stylesheet"
        />
      </Head>
      <body className="bg-[#0a0a0b]">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
