import { debounce, omit } from "lodash";
import { usePathname, useRouter } from "next/navigation";
import { useRef, type RefObject, useEffect } from "react";
import Textarea from "react-textarea-autosize";
import useSWR from "swr";
import type { FilterObject } from "@unep/bundles/events/builder/v2";
import { convertFilterObjectToUrl } from "@unep/bundles/search/filters/utils";
import { removeSpaces } from "@unep/bundles/search/utils/keywords";
import withSearchParameters from "@unep/bundles/search/withSearchParameters";
import SubmitIcon from "@unep/components/Chat/components/ui/SubmitIcon";

export function useEnterSubmit(): {
  formRef: RefObject<HTMLFormElement>;
  onKeyDown: (event: React.KeyboardEvent<HTMLTextAreaElement>) => void; // eslint-disable-line no-unused-vars
} {
  const formRef = useRef<HTMLFormElement>(null);

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLTextAreaElement>
  ): void => {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      formRef.current?.requestSubmit();
      event.preventDefault();
    }
  };

  return { formRef, onKeyDown: handleKeyDown };
}

export function PromptForm({
  onSubmit,
  input,
  setInput,
  isLoading,
  filterObject,
  router,
  clearMessages,
}: {
  onSubmit: (value: string) => void; // eslint-disable-line no-unused-vars
  isLoading: boolean;
  filterObject?: FilterObject;
  router?: any;
  input: string;
  /** setState-powered method to update the input value */
  setInput: React.Dispatch<React.SetStateAction<string>>;
  clearMessages: () => void;
}) {
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const { formRef, onKeyDown } = useEnterSubmit();
  const routerNext = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const { data: keywords, mutate: setKeywords } = useSWR("keywords", {
    fallbackData: filterObject?.keywords || "", // Use 'fallbackData' to set initial value
    revalidateOnMount: true, // Optional: Revalidate the data on component mount
  });

  const handleDebouncedChange = debounce((val) => {
    const newPath = { ...filterObject, ...{ keywords: removeSpaces(val) } };
    // if the keywords are blank omit them from the url
    const pickedItems = val.length > 0 ? newPath : omit(newPath, ["keywords"]);

    router?.push(
      `/resources/filter/${convertFilterObjectToUrl(pickedItems).join("/")}`,
      null,
      {
        shallow: true,
      }
    );
  }, 10000);

  const handleEmptyDebouncedChange = debounce(() => {
    const regex = /\/keywords=.*$/;

    // Replace the matched substring with an empty string
    const path = pathname?.replace(regex, "");

    routerNext.push(path!);
  });

  // Function to handle click event and clear messages
  const handleClearMessages = () => {
    clearMessages();
    setKeywords("");
    handleEmptyDebouncedChange();
  };

  return (
    <>
      <button
        onClick={(e) => {
          e.preventDefault();
          inputRef.current?.focus();
          handleClearMessages();
        }}
        type="button"
        className="text-white bg-unep-blue before:focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg 
          text-sm px-2 py-2.5 text-center inline-flex items-center max-w-max transition delay-150 duration-300 ease-in-out"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="30"
          height="15"
          className="ml-1"
        >
          <path
            fill="#FFFFFF"
            stroke="#fff"
            strokeWidth="2"
            d="M19 11H13V5c0-.6-.4-1-1-1s-1 .4-1 1v6H5c-.6 0-1 .4-1 1s.4 1 1 1h6v6c0 .6.4 1 1 1s1-.4 1-1v-6h6c.6 0 1-.4 1-1s-.4-1-1-1z"
          />
        </svg>
        <span className="truncate">New Topic</span>
      </button>
      <div
        className="w-full mb-0"
        dir={router?.locale === "ar" ? "rtl" : "ltr"}
      >
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (!input?.trim()) {
              return;
            }
            setInput("");
            await onSubmit(input);
          }}
          ref={formRef}
          className="w-full"
        >
          <div className="relative flex flex-col sm:max-w-5xl px-1 overflow-hidden max-h-90 grow bg-white border-gray-300 sm:rounded-md sm:border ml-2">
            <Textarea
              ref={inputRef}
              tabIndex={0}
              onKeyDown={onKeyDown}
              rows={1}
              value={
                filterObject?.keywords ? keywords?.replace("+", " ") : input
              }
              onChange={(e) => {
                const inputValue = e.target.value;
                if (inputValue.length <= 1000) {
                  setInput(inputValue);
                  setKeywords(inputValue);
                  handleDebouncedChange(inputValue);
                }
              }}
              placeholder="Ask me anything..."
              spellCheck={false}
              className="min-h-[90px] w-full resize-none px-4 py-[1.3rem] focus-within:outline-none sm:text-sm"
            />
            <div className="absolute bottom-2 right-2">
              <span className="text-unep-blue text-sm font-normal">
                {input.length}/1000
              </span>
            </div>
            <div className="absolute right-0 top-4 sm:right-4">
              <button
                type="submit"
                className={`text-unep-blue rounded-full p-2 ${
                  isLoading || input === ""
                    ? "cursor-not-allowed"
                    : "hover:text-unep-blue"
                }`}
                disabled={isLoading || input === ""}
              >
                <span className="sr-only">Send message</span>

                <SubmitIcon
                  type={isLoading || input === "" ? "submit" : "submit-fill"}
                  size={20}
                  aria-hidden
                  fillColor="currentColor"
                />
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}

export default withSearchParameters(PromptForm);
