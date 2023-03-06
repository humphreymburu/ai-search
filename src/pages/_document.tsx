import Document, {Html, Head, Main, NextScript, DocumentContext, DocumentInitialProps} from 'next/document'

class UnepDocument extends Document {
    static async getInitialProps(
        ctx: DocumentContext
    ): Promise<DocumentInitialProps> {
        const initialProps = await Document.getInitialProps(ctx);

        // newrelic.setTransactionName("App started transaction");
        // newrelic.addCustomAttribute("AppAttribute", "NextJs New Relic attribute");

        return {
            ...initialProps
        };
    }

    render(): JSX.Element {
        return (
            <Html>
                <Head>
                    
                </Head>
                <body>
                <Main />
                <NextScript />
                <noscript
                    dangerouslySetInnerHTML={{
                        __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-KGV3SQ" height="0" width="0" style="display: none; visibility: hidden;" />`,
                    }}
                />
                </body>
            </Html>
        );
    }
}

export default UnepDocument;
