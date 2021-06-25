import { Client } from "@elastic/elasticsearch";

const EsClient = () => {
    return new Client({
        cloud: {
            id: process.env.ELASTIC_CLOUD_ID as string,
        },
        auth: {
            username: 'elastic',
            password: process.env.ELASTIC_CLOUD_PASSWORD as string
        }
    });
};

export default EsClient;
