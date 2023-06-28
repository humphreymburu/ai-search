UNEP Headless Layer
---
![coverage](https://gitlab.com/unep/js/search-2.0/badges/develop/coverage.svg?job=coverage)

This project is based on NextJS(https://nextjs.org/) + Elastic Search.

Credentials for Elastic search are as shared for the other projects.

Local Setup
---
- You will need Node 16+
- Clone the repository and install the dependencies using `npm i`
- Create a `.env.local` file with the following values;

```
ELASTIC_CLOUD_ID=""
ELASTIC_CLOUD_PASSWORD=""
ELASTIC_SEARCH_INDEX="unep"
```
- Start the application by running `npm run start`. The application will be available at `http://localhost:3310`

Folder Structure
---
All the project code is under the `src` folder .

As per NextJS conformities, the server side rendered pages are under `src/pages`. It should be easy to 
check the components and modify as you see fit.

The components have been named in an easy to follow pattern. All custom components are under `src/components`.

There is a `src/utils` folder for functions that help with the query building and providing some Typescript types.

The redux store is found in `src/store`. Redux toolkit has been used for building the store and the `src/store/slices` has some useful structure to follow.

Lastly the api calls to elastic search are made using NextJS api routes. These are found under `src/pages/api`

Deployment
---
This will be deployed to AWS Fargate behind our current ALB. The ALB should be routing all requests to the `/resources/*` page.

Another alternative for a quick setup before going to fargate will be to use an iframe to simply embed the app.

TBD

Main Dependencies
---
- Tailwindcss
- NextJS
- ReactJS
- Redux Toolkit
- Typescript


Legacy URLS Handling
---
- Introduce getServerSideProps()
- By default main parameters for search are available on the url
- Rely on parameter changes as the sole driver for querying. Shallow routing on the frontend and for SSR we simply read the query parameters




