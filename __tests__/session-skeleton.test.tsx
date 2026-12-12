import { render } from "@testing-library/react-native";
import SessionSkeleton from "@/features/session/components/session-skeleton";

describe("SessionSkeleton", () => {
  it("renders the loading placeholder", () => {
    const { toJSON } = render(<SessionSkeleton />);

    expect(toJSON()).toBeTruthy();
  });
});
