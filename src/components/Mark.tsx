const marks={
  down:"M10 2v15m-6-6 6 6 6-6",
  up:"M10 18V3M4 9l6-6 6 6",
  back:"M18 10H2m6-6-6 6 6 6",
  next:"M2 10h16m-6-6 6 6-6 6",
  out:"M4 16 16 4M5 4h11v11",
  pause:"M7 4v12m6-12v12",
  sync:"M3 7h14l-4-4M17 13H3l4 4",
  enter:"M17 4v8H3m5-5-5 5 5 5"
};
export default function Mark({name}:{name:keyof typeof marks}){
  return <svg viewBox="0 0 20 20" className="mark" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={marks[name]}/></svg>;
}
