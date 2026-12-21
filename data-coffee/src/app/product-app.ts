/**
 * The DataCoffee product app owns accounts (email, Google, and Microsoft sign-in).
 * The website sends visitors there instead of keeping its own account system.
 */
export const PRODUCT_APP_URL = 'https://nice-pond-083c8ca10.7.azurestaticapps.net';
export const PRODUCT_SIGN_IN_URL = `${PRODUCT_APP_URL}/login`;
export const PRODUCT_SIGN_UP_URL = `${PRODUCT_APP_URL}/login?mode=signup`;

/** Route guard for the old /signin and /signup paths: hand off to the product login. */
export const redirectTo = (url: string) => () => {
  window.location.assign(url);
  return false;
};
