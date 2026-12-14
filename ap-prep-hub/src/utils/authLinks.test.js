import { sendWithReturnLink } from './authLinks';

test('asks for a link back to this site', async () => {
  const send = jest.fn().mockResolvedValue('ok');
  await expect(sendWithReturnLink(send, '/login')).resolves.toBe('ok');
  expect(send).toHaveBeenCalledWith({ url: `${window.location.origin}/login` });
});

test('an unlisted host still gets the email, just without the link', async () => {
  const send = jest.fn()
    .mockRejectedValueOnce({ code: 'auth/unauthorized-continue-uri' })
    .mockResolvedValueOnce('ok');
  await expect(sendWithReturnLink(send)).resolves.toBe('ok');
  expect(send).toHaveBeenLastCalledWith(undefined);
});

test('any other failure is reported, not retried', async () => {
  const send = jest.fn().mockRejectedValue({ code: 'auth/too-many-requests' });
  await expect(sendWithReturnLink(send)).rejects.toEqual({ code: 'auth/too-many-requests' });
  expect(send).toHaveBeenCalledTimes(1);
});
