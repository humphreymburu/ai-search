import type { Result } from "@unep/utils/types/search-result.type";
/**
 * Get the correct image url depending on the node type.
 *
 * @param node
 */
export const parseImageURL = (node: Result) => {
  let url;

  if (
    [
      "press_release",
      "article",
      "event_item",
      "report_flagship",
      "landing_page",
      "our_work",
      "regional_program_activity_work",
      "page",
      "news_articles",
      "events",
    ].includes(node._source.type)
  ) {
    url = node._source.billboard_image ? node._source.billboard_image?.url : "";
  } else if (["resource"].includes(node._source.type)) {
    url = node._source?.resource_cover_image
      ? node._source.resource_cover_image?.url
      : "";
  } else if (["resources_publications"].includes(node._source.type)) {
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
    type = node._source.story_type?.name || node._source.story_type?.[0].name;
  }

  if (node._source.type === "press_release") {
    return "Press Release";
  }

  if (node._source.type === "technical_highlight") {
    return "Technical Highlight";
  }

  if (
    node._source.type === "resource" ||
    node._source.type === "resources_publications"
  ) {
    return (
      node._source.resource_type?.name || node._source.resource_type?.[0].name
    );
  }

  if (node._source.type === "event_item" || node._source.type === "events") {
    return "Event";
  }

  if (node._source.type === "people") {
    return "People";
  }

  if (node._source.type === "report_flagship") {
    if (node._source.publication_type?.[0]?.name) {
      return node._source.publication_type?.[0]?.name;
    }
    return "Flagship Report";
  }

  if (
    node._source.type === "landing_page" ||
    node._source.type === "our_work" ||
    node._source.type === "feature_portal" ||
    node._source.type === "stub_content" ||
    node._source.type === "regional_program_activity_work" ||
    node._source.type === "page"
  ) {
    return "Topic";
  }

  return type;
};
