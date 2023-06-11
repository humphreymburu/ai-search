import { Client } from '@opensearch-project/opensearch';

const OpensearchClient = () => {
    return new Client({
        node: process.env.OPENSEARCH_SERVICE_URL,
        auth: {
            username: 'admin',
            password: process.env.OPENSEARCH_PASSWORD as string
        }
    });
};

export default OpensearchClient;