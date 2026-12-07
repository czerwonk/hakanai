// SPDX-License-Identifier: Apache-2.0

import { showSecret } from "../../src/components/get-result";
import { PayloadDataImpl } from "../../src/hakanai-client";

describe("Get Result Component", () => {
  let resultDiv: HTMLElement;

  beforeEach(() => {
    resultDiv = document.createElement("div");
    document.body.appendChild(resultDiv);

    Object.defineProperty(window, "i18n", {
      value: { t: jest.fn((key: string) => key) },
      writable: true,
    });
  });

  afterEach(() => {
    document.body.removeChild(resultDiv);
    jest.clearAllMocks();
  });

  test("clicking the text secret does not select the whole content", () => {
    const secret = "username: alice\npassword: s3cret";
    // Re-wrap so the array belongs to the jsdom realm and passes instanceof checks
    const payload = new PayloadDataImpl(new Uint8Array(new TextEncoder().encode(secret)));

    showSecret(payload, resultDiv, jest.fn(), "test-id");

    const textarea = resultDiv.querySelector("textarea.secret-display") as HTMLTextAreaElement;
    expect(textarea).toBeTruthy();

    const selectSpy = jest.spyOn(textarea, "select");
    textarea.click();

    expect(selectSpy).not.toHaveBeenCalled();
  });
});
