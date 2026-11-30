// @ts-check
import { test, expect } from '@playwright/test';

test( 'ensure username is required', async({ page }) => {
  await page.goto('https://www.saucedemo.com');

  await page.getByRole('button', { name:'Login' }).click();

  await expect(page.getByText("Username is required")).toBeVisible();
});

test( 'ensure valid username is required', async({ page }) => {
  await page.goto('https://www.saucedemo.com');

  await page.getByLabel('Username').fill('unstandard_user');
  await page.getByRole('button', { name:'Login' }).click();

  await expect(page.getByText("Password is required")).toBeVisible();
});

test( 'ensure password is required', async({ page }) => {
  await page.goto('https://www.saucedemo.com');

  await page.getByLabel('Username').fill('standard_user');
  await page.getByRole('button', { name:'Login' }).click();

  await expect(page.getByText("Password is required")).toBeVisible();
});

test( 'ensure valid password is required', async({ page }) => {
  await page.goto('https://www.saucedemo.com');

  await page.getByLabel('Username').fill('standard_user');
  await page.getByLabel('Password').fill('invalid_password');

  await page.getByRole('button', { name:'Login' }).click();

  await expect(page.getByText("Username and password do not match any user in this service")).toBeVisible();
});

test( 'ensure user can login successfully', async({ page }) => {
  await page.goto('https://www.saucedemo.com');

  await page.getByLabel('Username').fill('standard_user');
  await page.getByLabel('Password').fill('secret_sauce');

  await page.getByRole('button', { name:'Login' }).click();

  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
});