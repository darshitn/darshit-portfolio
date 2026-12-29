const paths = {
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3 2",
  desktop: "M3 4h18v13H3zM12 17v4m-5 0h10",
  mobile: "M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2ZM11 19h2",
  play: "M6 4v16l13-8Z",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6",
  test: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM8 12l3 3 5-6",
  trophy: "M6 4h12v5a6 6 0 0 1-12 0zM6 6H2q0 6 5 6m11-6h4q0 6-5 6m-5 3v5m-5 1h10",
  book: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6zm0 0v14",
  code: "m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16",
  network: "M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0m-11 4a6 6 0 0 1 8 0m-4 3v1",
  send: "m2 10 20-8-8 20-3-9-9-3ZM11 13 22 2",
  expand: "M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5",
  external: "M5 19 19 5M6 5h13v13",
  arrow: "M3 12h17m-7-7 7 7-7 7",
  close: "m5 5 14 14M5 19 19 5",
  moon: "M20.9 14A9 9 0 0 1 10 3.1 9.1 9.1 0 1 0 20.9 14Z",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4",
  copy: "M9 8h10q2 0 2 2v10q0 2-2 2H9q-2 0-2-2V10q0-2 2-2ZM3 16V4q0-2 2-2h10",
  check: "m3 13 6 6L21 5",
  mail: "M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM3 6l9 7 9-7",
};

export function Icon({ name }: { name: keyof typeof paths }) {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
    <path d={paths[name]} />
  </svg>;
}
