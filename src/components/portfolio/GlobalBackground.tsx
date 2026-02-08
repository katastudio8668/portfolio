import mountain from "@/assets/images/mountain.png";

const GlobalBackground = () => {
  return (
    <div className="pointer-events-none absolute inset-0 z-0">
      <div className="absolute inset-0 bg-[#16231A]" />
      <img
        src={mountain}
        alt=""
        aria-hidden="true"
        className="absolute left-1/2 bottom-0 h-[2003px] w-[1920px] -translate-x-1/2 object-cover"
      />
      <div className="absolute left-1/2 bottom-0 h-[2003px] w-[1920px] -translate-x-1/2 bg-[linear-gradient(180deg,rgba(22,35,26,0)_0%,rgba(22,35,26,0.42)_100%)]" />
    </div>
  );
};

export default GlobalBackground;
