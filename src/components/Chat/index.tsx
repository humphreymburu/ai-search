import { debounce } from "lodash";
import React, { useCallback, useEffect, useRef, useState } from "react";
import withSearchParameters from "@unep/bundles/search/withSearchParameters";
import { filterSources } from "./chat-message";
import { ChatWindow } from "./ChatWindow";
import SourceListBox from "./components/sourceListBox";
import Loader from "./components/ui/Loader";
import useChat from "./useChat";
import type { Message } from "../Chat/types";
import Logo from "../Nav/TopBar/Logo";

const useDebounceState = (initialValue, delay) => {
  const [value, setValue] = useState(initialValue);
  const debouncedValueRef = useRef(initialValue);

  const debouncedSetter = useRef(
    debounce((newValue) => {
      debouncedValueRef.current = newValue;
      setValue(newValue);
    }, delay)
  ).current;

  const handleChange = (newValue) => {
    debouncedSetter(newValue);
  };

  return [value, handleChange, debouncedValueRef.current];
};

export function Chat({ filterObject }) {
  const [showModal, setShowModal] = useState(false);

  const handleShowModal = () => {
    document.body.style.overflow = "hidden";
    setShowModal(true);
  };

  const handleCloseModal = () => {
    document.body.style.overflow = "unset";
    setShowModal(false);
  };

  const { messages, append, isLoading } = useChat({});

  const [searchValue, setSearchValue] = useDebounceState(
    filterObject?.keywords || "",
    10000
  );

  useEffect(() => {
    if (filterObject?.keywords) {
      setSearchValue(filterObject.keywords);
    }
  }, [filterObject?.keywords, setSearchValue]);

  const handleDebouncedValue = useCallback(
    debounce(async (value) => {
      if (value === "") {
        return;
      }
      await submit(value);
    }, 5000),
    []
  ); // Debounce for 5000 milliseconds

  const submit = (() => {
    return async (value) => {
      try {
        await append({
          content: value,
          role: "user",
        });
      } catch (error) {
      } finally {
      }
    };
  })();

  useEffect(() => {
    handleDebouncedValue(searchValue);
    // Cleanup function to cancel debounce on unmount or dependency change
    return () => handleDebouncedValue.cancel();
  }, [searchValue, handleDebouncedValue]);

  const [finalAiMessage, setFinalAiMessage] = useState<Message>({
    id: "",
    content: "",
    role: "assistant",
    sources: [],
  });

  const allSources = finalAiMessage.sources ?? [];
  const { filtered: filteredSources } = filterSources(allSources);

  useEffect(() => {
    if (messages.length > 0) {
      const finalMessage = messages[messages.length - 1];
      setFinalAiMessage(finalMessage);
    }
  }, [messages]);

  return (
    <>
      <div className="flex flex-col container mx-auto max-w-screen-lg mb-6 min-h-52">
        {isLoading && <Loader count={4} />}

        {!isLoading && finalAiMessage.content.length >= 550 && (
          <div className="relative summarizer w-full pb-6">
            <div className="overflow-hidden relative ">
              <div className="transition-all duration-660 ease-[cubic-bezier(0.4,0,0,1)] mb-2.5	">
                <p>
                  {finalAiMessage?.content
                    .substring(0, 600)
                    .split(/\.(?=\s)/)
                    .slice(0, -1)
                    .join(". ") + "..."}
                </p>
              </div>
              <div className="container flex flex-col items-start mb-2.5">
                <div className="flex flex-nowrap min-w-max max-w-max mr-2">
                  <h6 className="text-base font-bold">Sources: </h6>
                </div>

                {filteredSources.map((source, index) => (
                  <div className="w-full mx-4" key={index}>
                    <SourceListBox source={source} />
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-center min-w-fit ">
              <button
                type="button"
                className="inline-block bg-green-600 hover:bg-green-800 text-white font-semibold uppercase py-2 px-4 justify-center me-2 my-4 text-sm focus:outline-none"
                onClick={handleShowModal}
              >
                Show more
              </button>
            </div>
          </div>
        )}

        {showModal && (
          <div className="relative z-20 w-full h-dvh opacity-100 visible chat delay-0">
            <div className="fixed inset-0 transition-opacity bg-slate-50"></div>
            <div className="fixed inset-0 z-10 overflow-y-auto">
              <div className="relative flex h-[calc(100vh_-_theme(spacing.16))] overflow-hidden">
                <div className="fixed z-[5] left-0 right-0 top-0 pl-14 pr-11 md:text-left md:pr-[10rem] lg:pr-14 lg:text-center pt-4 lg:pt-2 pb-4 bg-gradient-to-b from-bg-200 from-25% to-bg-200/0 pointer-events-none">
                  <div className="Logo overflow-hidden pr-4">
                    <Logo />
                  </div>
                </div>
                <div className="group w-full overflow-auto pl-0 animate-in duration-300 ease-in-out peer-[[data-state=open]]:lg:pl-[250px] peer-[[data-state=open]]:xl:pl-[300px]">
                  <ChatWindow
                    title="UNEP Conversational Search"
                    placeholder="Ask"
                    searchMessages={messages}
                  ></ChatWindow>
                </div>
              </div>
              <div className="bg-transparent px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6 absolute top-4 right-8 z-20">
                <button
                  type="button"
                  className="text-unep-blue bg-transparent hover:bg-gray-200 hover:text-blue-600 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
                  data-modal-hide="default-modal"
                  onClick={handleCloseModal}
                >
                  <svg
                    className="w-5 h-5"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 14 14"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                    />
                  </svg>
                  <span className="sr-only">Close modal</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default withSearchParameters(Chat);
