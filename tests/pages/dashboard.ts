import { Page, Locator } from "@playwright/test";
import { get } from "node:http";
import { test } from "../fixtures/test-fixtures";
import { LoginPage } from "./login-page";

export class Dashboard {
  public loginPage: LoginPage;
  public page: Page;

  constructor(page: Page, loginPage: LoginPage) {
    this.page = page;
    this.loginPage = loginPage;
  }
  get Title() {
    return this.page.locator("#main-content").getByText("Dashboard");
  }
  get CloudID() {
    return this.page.getByText('Cloud ID : 56036D19', { exact: true });
  }
  get ClientName() {
    return this.page.getByRole('heading', { name: 'Hi, Kira.' });
  }
  get map() {
    return this.page.getByRole("region", { name: "Map" });
  }
  get locationsText() {
    return this.page.getByText("Locations");
  }

  get locationIcon() {
    return this.page.locator(".fa.fa-map-marker");
  }
  get totalLocationCount() {
    return this.page
      .locator("div")
      .filter({ hasText: /^Locations\d+$/ })
      .nth(2)
      .innerText();
  }
  get totalPlayersText() {
    return this.page.getByText("Total Players");
  }
  get totalPlayersIcon() {
    return this.page.locator(".icon-screen-desktop").first();
  }
  get totalScreensCount() {
    return this.page.locator("h4.number").nth(1);
  }

  get onlineScreenTitle(){
    return this.page.locator("//div[normalize-space()='Online Players']");

  }
  get onlineScreensCount() {
    return this.page
      .locator("div.content")
      .filter({ hasText: /^Online Players/ })
      .locator("h4.number");
  }

  get onlineScreenIcon() {
    return this.page.locator(".icon.bg-success > .icon-screen-desktop");
  }

  getOnlinePlayersCount(string: string) {
    return this.page.getByRole("heading", { name: "${string}", exact: true });
  }

  get addPlayerButton() {
    return this.page.getByRole("button", { name: /Add Player/i });
  }
  get addPlayerPageText() {
    return this.page.getByRole("heading", { name: "Add Player" });
  }
  get addCampaignButton() {
    return this.page.getByRole("button", { name: /Add Campaign/i });
  }
  get addCampaignPageText() {
    return this.page.getByRole("heading", { name: "Create Campaign" });
  }

  get notificationIcon() {
    return this.page.locator("i.fa.fa-bell");
  }
  get notificationPopupHeader() {
    return this.page.locator("strong").filter({ hasText: /^Notifications$/ });
  }

  // Calendar Elements
  get calendar() {
    const page = this.page;

    return {
      get icon() {
        return page.locator(".icon-calendar");
      },

      get overlay() {
        return page.locator(".cdk-overlay-backdrop");
      },

      get nextMonthButton() {
        return page.getByLabel("Next month");
      },

      get previousMonthButton() {
        return page.getByLabel("Previous month");
      },

      get DateTimeIcon() {
        return page.locator(".calendar_icon");
      },

      get minusHourButton() {
        return page.getByRole("button", { name: "Minus a hour" });
      },
      get addHourButton() {
        return page.getByRole("button", { name: "Add a hour" });
      },

      get minusMinuteButton() {
        return page.getByRole("button", { name: "Minus a minute" });
      },

      get addMinuteButton() {
        return page.getByRole("button", { name: "Add a minute" });
      },

      get setButton() {
        return page.getByRole("button", { name: "Set" });
      },

      get cancelButton() {
        return page.getByRole("button", { name: "Cancel" });
      },
      get clearButton() {
        return page.getByTitle("Clear");
      },
     
      get monthYearButton() {
      return page.locator(
    "button[aria-label='Choose month and year'] span.owl-dt-control-content"
  );
}
    };
  }
  get scheduleCalendar() {
    const page = this.page;

    return {
      get previousMonthButton() {
        return page.getByRole("button", { name: "Previous month" });
      },

      get nextMonthButton() {
        return page.getByRole("button", { name: "Next month" });
      },

      get todayButton() {
        return page.getByRole("button", { name: "Today" });
      },

      getVerifyMonthText(month: string) {
        return page.getByRole("heading", { name: month });
      },
    };
  }
  public async TotalLocationCount(): Promise<string> {
    const actualText = await this.totalLocationCount;

    const actualCount = actualText.match(/\d+/)?.[0];

    console.log("Actual Location Count:", actualCount);

    return actualCount ?? "";
  }

  public async TotalScreensCount(): Promise<string> {
    return await this.totalScreensCount.innerText();
  }

  public async OnlineScreensCount(): Promise<string> {
    return await this.onlineScreensCount.innerText();
  }
 public async launchDashboard() {
    // Step 1: Launch the application
    await this.loginPage.launchWeb();

    // Step 2: Login to the application
    await this.loginPage.loginWeb();
  }

}
