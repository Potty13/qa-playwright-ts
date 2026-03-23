import { Page, expect } from '@playwright/test';

export class InventoryPage {
  constructor(private page: Page) {}

  async isLoaded() {
    await expect(this.page.locator('.title')).toHaveText('Products');
  }
}