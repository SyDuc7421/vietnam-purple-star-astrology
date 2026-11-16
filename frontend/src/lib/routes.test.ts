import { describe, expect, it } from "vitest";
import nextConfig from "../../next.config";

describe("route tiếng Anh (decision 012)", () => {
  it("link cũ /la-so, /da-luu chuyển hẳn sang /chart, /saved", async () => {
    const redirects = await nextConfig.redirects!();
    expect(redirects).toEqual(
      expect.arrayContaining([
        { source: "/la-so", destination: "/chart", permanent: true },
        { source: "/da-luu", destination: "/saved", permanent: true },
      ])
    );
  });
});
