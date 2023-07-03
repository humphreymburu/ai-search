import { useRouter } from "next/router";

/**
 * Transcribe URL query parameters into a state object.
 *
 *  This works with both NextJS pages and any other React component. within the app.
 *
 * @param Component
 * @returns
 */
export default function withSearchParameters(
  Component: React.ComponentType<any>
) {
  return function SearchInjected(props: any) {
    const router = useRouter();

    const filters: string[] = router.query.filter as string[];

    const filtersArray = filters
      ?.map((filter, key) => {
        if (key !== 0) {
          return filter.split("=");
        }
      })
      .filter((fltr) => fltr !== undefined);

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    const obj = filtersArray ? Object.fromEntries(filtersArray) : {};

    const propsWithParameters = { ...props, ...{ filterObject: obj, router } };

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    return <Component {...propsWithParameters} />;
  };
}
