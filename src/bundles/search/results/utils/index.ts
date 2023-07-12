import type { Result } from "@opensearch-project/opensearch/api/types";

/**
 * Get the correct image url depending on the node type.
 *
 * @param node
 */
export const parseImageURL = (node: Result) => {
  let url;

  if (
    ["press_release", "article", "event_item", "report_flagship"].includes(
      node._source.type
    )
  ) {
    url = node._source.billboard_image ? node._source.billboard_image?.url : "";
  } else if (["resource"].includes(node._source.type)) {
    url = node._source?.resource_cover_image
      ? node._source.resource_cover_image?.url
      : "";
  } else if (["people"].includes(node._source.type)) {
    url = node._source?.profile_picture
      ? node._source?.profile_picture?.url
      : "";
  }

  return url;
};

export const parseContentType = (node: Result) => {
  let type;

  if (node._source.resource_type !== undefined) {
    type = node._source.resource_type?.name;
  }

  if (node._source.story_type !== undefined) {
    type = node._source.story_type?.name;
  }

  if (node._source.type === "press_release") {
    return "Press Release";
  }

  if (node._source.type === "technical_highlight") {
    return "Technical Highlight";
  }

  if (node._source.type === "resource") {
    return node._source.resource_type?.name;
  }

  if (node._source.type === "event_item") {
    return "Event";
  }

  if (node._source.type === "people") {
    return "People";
  }

  if (node._source.type === "report_flagship") {
    return "Flagship Report";
  }

  return type;
};
