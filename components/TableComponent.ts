import { Page, Locator, expect } from '@playwright/test';

export class TableComponent {
  private readonly page: Page;
  readonly tableRoot:        Locator;
  readonly headers:          Locator;
  readonly rows:             Locator;
  readonly paginationNext:   Locator;
  readonly paginationPrev:   Locator;
  readonly pageSizeSelector: Locator;
  readonly totalCount:       Locator;
  readonly searchInput:      Locator;
  readonly loadingSpinner:   Locator;
  readonly emptyState:       Locator;

  constructor(page: Page, tableTestId: string = 'data-table') {
    this.page             = page;
    this.tableRoot        = page.getByTestId(tableTestId);
    this.headers          = this.tableRoot.locator('thead th');
    this.rows             = this.tableRoot.locator('tbody tr');
    this.paginationNext   = page.getByTestId('pagination-next');
    this.paginationPrev   = page.getByTestId('pagination-prev');
    this.pageSizeSelector = page.getByTestId('page-size');
    this.totalCount       = page.getByTestId('total-count');
    this.searchInput      = page.getByTestId('table-search');
    this.loadingSpinner   = page.getByTestId('table-loading');
    this.emptyState       = page.getByTestId('table-empty');
  }

  async waitForLoad(): Promise<void> {
    await this.loadingSpinner.waitFor({ state: 'hidden', timeout: 15_000 }).catch(() => {});
    await this.tableRoot.waitFor({ state: 'visible' });
  }

  async getRowCount(): Promise<number> {
    return this.rows.count();
  }

  async getHeaderNames(): Promise<string[]> {
    const count = await this.headers.count();
    const names: string[] = [];
    for (let i = 0; i < count; i++) {
      names.push(((await this.headers.nth(i).textContent()) ?? '').trim());
    }
    return names;
  }

  async getCellValue(rowIndex: number, colIndex: number): Promise<string> {
    return ((await this.rows.nth(rowIndex).locator('td').nth(colIndex).textContent()) ?? '').trim();
  }

  async getRowData(rowIndex: number): Promise<string[]> {
    const cells = this.rows.nth(rowIndex).locator('td');
    const count = await cells.count();
    const data: string[] = [];
    for (let i = 0; i < count; i++) {
      data.push(((await cells.nth(i).textContent()) ?? '').trim());
    }
    return data;
  }

  async clickRow(rowIndex: number): Promise<void> {
    await this.rows.nth(rowIndex).click();
  }

  async clickActionInRow(rowIndex: number, action: string): Promise<void> {
    await this.rows.nth(rowIndex).getByRole('button', { name: action }).click();
  }

  async sortByColumn(columnName: string): Promise<void> {
    await this.headers.filter({ hasText: columnName }).click();
    await this.waitForLoad();
  }

  async search(query: string): Promise<void> {
    await this.searchInput.fill(query);
    await this.page.keyboard.press('Enter');
    await this.waitForLoad();
  }

  async nextPage(): Promise<void> {
    await this.paginationNext.click();
    await this.waitForLoad();
  }

  async prevPage(): Promise<void> {
    await this.paginationPrev.click();
    await this.waitForLoad();
  }

  async setPageSize(size: number): Promise<void> {
    await this.pageSizeSelector.selectOption(String(size));
    await this.waitForLoad();
  }

  async getTotalCount(): Promise<number> {
    const text = await this.totalCount.textContent();
    const match = text?.match(/\d+/);
    return match ? parseInt(match[0], 10) : 0;
  }

  async findRowIndexByText(text: string): Promise<number> {
    const count = await this.rows.count();
    for (let i = 0; i < count; i++) {
      const rowText = await this.rows.nth(i).textContent();
      if (rowText?.includes(text)) return i;
    }
    return -1;
  }

  async assertRowContains(rowIndex: number, text: string): Promise<void> {
    await expect(this.rows.nth(rowIndex)).toContainText(text);
  }

  async assertEmpty(): Promise<void> {
    await expect(this.emptyState).toBeVisible();
  }

  async assertRowCount(count: number): Promise<void> {
    await expect(this.rows).toHaveCount(count);
  }
}
