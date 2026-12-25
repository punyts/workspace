import type { Locator, Page } from '@playwright/test';
import { expect, refundCheckout, signIn, test } from './fixtures.js';

/** The Agent use page's app */
const appOf = (page: Page): Locator => page.locator('#page-app');

/** One of the amounts of the balance (Included with your account, Added, Used, Left): its value under its label */
const amountOf = (page: Page, label: string): Locator => appOf(page).locator('ui-panel').filter({ has: page.getByText(label, { exact: true }) }).last().locator('ui-text').last();

/** What the page says after a payment */
const notice = (page: Page): Locator => appOf(page).locator('ui-alert').getByRole('status');

/** The payments, newest first: the rows with cells, not the head, which a phone hides while its rows are cards */
const payments = (page: Page): Locator => appOf(page).getByRole('row').filter({ has: page.getByRole('cell') });

// Only this spec buys agent use, each size as its own person, so a balance is one test's alone
const buyer = (project: string): string => (project === 'phone' ? 'carol' : 'dan');
test.describe.configure({ mode: 'serial' });

test.describe('Agent use', () => {
    test.beforeEach(async ({ context }, info) => {
        await signIn(context, buyer(info.project.name));
    });

    test('home opens the Agent use page, with what they have and the amounts to add', async ({ home, page }) => {
        await home.goto();
        await home.openTab('Usage');
        await expect(home.app.getByText('You have used $0.00 of $5.00.').filter({ visible: true })).toBeVisible();
        await home.app.getByRole('button', { name: 'Agent use', exact: true }).click();
        await page.waitForURL(/\/settings\/billing$/);
        const app = appOf(page);
        await expect(app.getByRole('heading', { name: 'Agent use', level: 1 })).toBeVisible();
        await expect(amountOf(page, 'Added')).toHaveText(/^\$\d+\.\d{2}$/);
        await expect(app.getByRole('button', { name: 'Add $10.00' })).toBeVisible();
        await expect(app.getByRole('button', { name: 'Add $25.00' })).toBeVisible();
    });

    test('a purchase through the checkout page adds agent use, a refund takes it off, and a cancel charges nothing', async ({ page }) => {
        // Arrange
        await page.goto('/settings/billing');
        const app = appOf(page);
        const added = amountOf(page, 'Added');
        // The buyer has the $5.00 every person who signs in here is given, and has bought nothing yet
        await expect(added).toHaveText('$5.00');
        const before = 5;

        // Act: buy $10 on the stand-in checkout page
        await app.getByRole('button', { name: 'Add $10.00' }).click();
        await expect(page.getByRole('heading', { name: 'Stand-in checkout' })).toBeVisible();
        await expect(page.getByText('Magnetic agent use ($10.00)').filter({ visible: true })).toBeVisible();
        await page.getByRole('button', { name: 'Pay $10.00' }).click();

        // Assert
        await page.waitForURL(/\/settings\/billing\?paid=cs_e2e_/);
        await expect(notice(page)).toHaveText('$10.00 of agent use is added. Thank you.');
        await expect(added).toHaveText(`$${(before + 10).toFixed(2)}`);
        await expect(payments(page).first()).toContainText('Payment');
        await expect(payments(page).first()).toContainText('$10.00');

        // Act: the payment is refunded
        const session = new URL(page.url()).searchParams.get('paid') ?? '';
        await refundCheckout(session, 1000);
        await page.goto('/settings/billing');

        // Assert
        await expect(added).toHaveText(`$${before.toFixed(2)}`);
        await expect(payments(page).filter({ hasText: 'Refund' }).first()).toContainText('−$10.00');

        // Act: a checkout cancelled on the provider's page
        await app.getByRole('button', { name: 'Add $25.00' }).click();
        await page.getByRole('link', { name: 'Cancel' }).click();

        // Assert
        await expect(notice(page)).toHaveText('The payment was cancelled. Nothing was charged.');
        await expect(added).toHaveText(`$${before.toFixed(2)}`);
    });
});
