import { useTheme } from "@/providers/ThemeContext";

const ScreenContent = (size: number[]) => {
  const { colors } = useTheme();
  return (
    <div
      className="inline-block min-h-full min-w-full overflow-hidden"
      style={{
        backgroundColor: colors.background,
        overscrollBehaviorY: "none",
        opacity: 1,
        overflowY: "auto",
        width: `${size[0]}px`,
        height: `${size[1]}px`,
      }}
    >
      <h1>Loading</h1>
    </div>
  );
};

export default ScreenContent;
