const CookieSplitter = require('../CookieSplitter');
const splitCookiesString = CookieSplitter.splitCookiesString;
const cookiesFromString = CookieSplitter.cookiesFromString;

const array = ['a', 'b'];

const cookieNoParams = 'sessionid=6ky4pkr7qoi4me7rwleyvxjove25huef';
const cookieWithParams = `${cookieNoParams}; HttpOnly; Path=/`;
const cookieWithExpires = 'cid=70125eaa-399a-41b2-b235-8a5092042dba; expires=Thu, 04-Jun-2020 12:17:56 GMT; Max-Age=63072000; Path=/; HttpOnly; Secure';
const cookieWithExpiresAtEnd = 'client_id=70125eaa-399a-41b2-b235-8a5092042dba; Max-Age=63072000; Path=/; expires=Thu, 04-Jun-2020 12:17:56 GMT';

const firstWithParamSecondNoParam = `${cookieWithParams}, ${cookieNoParams}`;
const threeNoParams = `${cookieNoParams}, ${cookieNoParams}, ${cookieNoParams}`;
const threeWithParams = `${cookieWithParams}, ${cookieWithParams}, ${cookieWithParams}`;
const firstWithExpiresSecondNoParam = `${cookieWithExpires}, ${cookieNoParams}`;
const firstWithExpiresSecondWithParam = `${cookieWithExpires}, ${cookieWithParams}`;
const firstWithExpiresAtEndSecondNoParam = `${cookieWithExpiresAtEnd}, ${cookieNoParams}`;
const firstWithExpiresAtEndSecondWithParam = `${cookieWithExpiresAtEnd}, ${cookieWithParams}`;
const firstWithExpiresSecondWithExpires = `${cookieWithExpires}, ${cookieWithExpires}`;
const firstWithExpiresSecondWithExpiresAtEnd = `${cookieWithExpires}, ${cookieWithExpiresAtEnd}`;
const firstWithExpiresAtEndSecondWithExpires = `${cookieWithExpiresAtEnd}, ${cookieWithExpires}`;
const firstWithExpiresAtEndSecondWithExpiresAtEnd = `${cookieWithExpiresAtEnd}, ${cookieWithExpiresAtEnd}`;
const firstWithExpiresSecondWithExpiresAtEndThirdWithExpires = `${cookieWithExpires}, ${cookieWithExpiresAtEnd}, ${cookieWithExpires}`;
const firstWithExpiresSecondWithExpiresAtEndThirdWithExpiresAtEnd = `${cookieWithExpires}, ${cookieWithExpiresAtEnd}, ${cookieWithExpiresAtEnd}`;
const threeWithExpires = `${cookieWithExpires}, ${cookieWithExpires}, ${cookieWithExpires}`;
const threeWithExpiresAtEnd = `${cookieWithExpiresAtEnd}, ${cookieWithExpiresAtEnd}, ${cookieWithExpiresAtEnd}`;


describe('COOKIE SPLITTER', () => {
  test('Return array if Array', async () => {
    expect(splitCookiesString(array)).toEqual(expect.arrayContaining(array));
  });

  test('Empty string', async () => {
    expect(splitCookiesString('')).toEqual(expect.arrayContaining([]));
  });

  test('Single cookie, no params', async () => {
    expect(splitCookiesString(cookieNoParams))
      .toEqual(expect.arrayContaining([cookieNoParams]));
  });

  test('Single cookie with params', async () => {
    expect(splitCookiesString(cookieWithParams))
      .toEqual(expect.arrayContaining([cookieWithParams]));
  });

  test('Three no params', async () => {
    expect(splitCookiesString(threeNoParams))
      .toEqual(expect.arrayContaining([cookieNoParams, cookieNoParams, cookieNoParams]));
  });

  test('Three with params', async () => {
    expect(splitCookiesString(threeWithParams))
      .toEqual(expect.arrayContaining([cookieWithParams, cookieWithParams, cookieWithParams]));
  });

  test('First with params, second no params', async () => {
    expect(splitCookiesString(firstWithParamSecondNoParam))
      .toEqual(expect.arrayContaining([cookieWithParams, cookieNoParams]));
  });

  test('Single with expires', async () => {
    expect(splitCookiesString(cookieWithExpires))
      .toEqual(expect.arrayContaining([cookieWithExpires]));
  });

  test('Single with expires at end', async () => {
    expect(splitCookiesString(cookieWithExpiresAtEnd))
      .toEqual(expect.arrayContaining([cookieWithExpiresAtEnd]));
  });

  test('First with expires, second no params', async () => {
    expect(splitCookiesString(firstWithExpiresSecondNoParam))
      .toEqual(expect.arrayContaining([cookieWithExpires, cookieNoParams]));
  });

  test('First with expires, second with params', async () => {
    expect(splitCookiesString(firstWithExpiresSecondWithParam))
      .toEqual(expect.arrayContaining([cookieWithExpires, cookieWithParams]));
  });

  test('First with expires at end, second no params', async () => {
    expect(splitCookiesString(firstWithExpiresAtEndSecondNoParam))
      .toEqual(expect.arrayContaining([cookieWithExpiresAtEnd, cookieNoParams]));
  });

  test('First with expires at end, second with params', async () => {
    expect(splitCookiesString(firstWithExpiresAtEndSecondWithParam))
      .toEqual(expect.arrayContaining([cookieWithExpiresAtEnd, cookieWithParams]));
  });

  test('First with expires, second with expires', async () => {
    expect(splitCookiesString(firstWithExpiresSecondWithExpires))
      .toEqual(expect.arrayContaining([cookieWithExpires, cookieWithExpires]));
  });

  test('First with expires, second with expires at end', async () => {
    expect(splitCookiesString(firstWithExpiresSecondWithExpiresAtEnd))
      .toEqual(expect.arrayContaining([cookieWithExpires, cookieWithExpiresAtEnd]));
  });

  test('First with expires at end, second with expires', async () => {
    expect(splitCookiesString(firstWithExpiresAtEndSecondWithExpires))
      .toEqual(expect.arrayContaining([cookieWithExpiresAtEnd, cookieWithExpires]));
  });

  test('First with expires at end, second with expires at end', async () => {
    expect(splitCookiesString(firstWithExpiresAtEndSecondWithExpiresAtEnd))
      .toEqual(expect.arrayContaining([cookieWithExpiresAtEnd, cookieWithExpiresAtEnd]));
  });

  test('First with expires, second with expires at end, third with expires', async () => {
    expect(splitCookiesString(firstWithExpiresSecondWithExpiresAtEndThirdWithExpires))
      .toEqual(expect.arrayContaining([
        cookieWithExpires,
        cookieWithExpiresAtEnd,
        cookieWithExpires,
      ]));
  });

  test('First with expires, second with expires at end, third with expires at end', async () => {
    expect(splitCookiesString(firstWithExpiresSecondWithExpiresAtEndThirdWithExpiresAtEnd))
      .toEqual(expect.arrayContaining([
        cookieWithExpires,
        cookieWithExpiresAtEnd,
        cookieWithExpiresAtEnd,
      ]));
  });

  test('Three with expires', async () => {
    expect(splitCookiesString(threeWithExpires))
      .toEqual(expect.arrayContaining([
        cookieWithExpires,
        cookieWithExpires,
        cookieWithExpires,
      ]));
  });

  test('Three with expires at end', async () => {
    expect(splitCookiesString(threeWithExpiresAtEnd))
      .toEqual(expect.arrayContaining([
        cookieWithExpiresAtEnd,
        cookieWithExpiresAtEnd,
        cookieWithExpiresAtEnd,
      ]));
  });

  test('Cookie parsing', async () => {
    expect(cookiesFromString(cookieWithExpires))
      .toEqual(expect.arrayContaining([{
        name: 'cid',
        value: '70125eaa-399a-41b2-b235-8a5092042dba',
        expiration: new Date('Thu, 04-Jun-2020 12:17:56 GMT'),
        maxAge: 63072000,
        path: '/',
        httpOnly: true,
        secure: true,
      }]));
  });
});
