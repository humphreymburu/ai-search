export default function Icons(props) {
  return (
    <div className="flex flex-row text-2xl gap-1 items-center">
      {props.children}
      <span className="font-bold">{props.count}</span>
      <span className="pl-2"> {props.name}</span>
    </div>
  );
}
