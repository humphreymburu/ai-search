type CurrentPositionProps = {
  total_items: number;
  current_page: number;
  items_per_page?: number;
};

function CurrentPosition({
  total_items,
  current_page,
  items_per_page,
}: CurrentPositionProps) {
  
  if (total_items <= 0) {
    return null; // Return null to prevent rendering anything
  }
  
  const computedCurrentPageStart = () => {
    if (current_page > 1) {
      return (items_per_page ?? 20) * (current_page - 1) + 1;
    }

    return 1;
  };

  const computedPageEnd = () => {

    if (current_page > 1) {
      return (items_per_page ?? 20) * current_page;
    }

    return items_per_page ?? total_items < 20 ? total_items : 20;
  };

  return (
    <p className="leading-8 text-base">
      Showing {computedCurrentPageStart()} to {computedPageEnd()} of{" "}
      {total_items!.toLocaleString("en-US")} records
    </p>
  );
}

export default CurrentPosition;
