export default function GridLayout() {
  const insideLines =
    "before:absolute before:top-0 before:bottom-0 before:w-[1px] before:opacity-60 before:bg-[#383644] ";
  return (
    <div
      className={
        "px-0 vertical-lines absolute -z-1 top-0 bottom-0 w-full left-0 right-0 flex bg-black"
      }
    >
      <div className={"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 w-full"}>
        <div
          className={"block border-x-[1px] md:border-r-0 border-[#383644]"}
        ></div>
        <div className={insideLines + "   relative  hidden lg:flex"}></div>
        <div className={insideLines + " hidden lg:flex "}></div>
        <div
          className={
            insideLines + " hidden md:flex border-r-[1px] border-[#383644]"
          }
        ></div>
      </div>
    </div>
  );
}
