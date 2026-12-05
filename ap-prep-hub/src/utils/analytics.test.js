describe('analytics', () => {
  const env = { ...process.env };
  afterEach(() => { process.env = { ...env }; delete window.dataLayer; delete window.gtag; });

  it('keeps the landing page_view even when it comes before initAnalytics', () => {
    process.env.REACT_APP_GA_MEASUREMENT_ID = 'G-TEST';
    process.env.NODE_ENV = 'production';
    jest.isolateModules(() => {
      const { trackPageView } = require('./analytics');
      trackPageView('/ai-tutors/ap-biology');
    });
    const events = window.dataLayer.map((args) => [...args]);
    expect(events).toContainEqual(['event', 'page_view', expect.objectContaining({ page_path: '/ai-tutors/ap-biology' })]);
  });
});
