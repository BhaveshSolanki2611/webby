export const films=[
  {id:"ember",name:"Two coffees at 4:30",brand:"Ember Coffee",category:"Café ordering",
    copy:"A customer orders ahead. The barista sends back a pickup time and a ticket.",
    route:"/ember/",cta:"Order a coffee",image:"/ember-s.webp",technique:"AI-assisted café footage and interface animation."},
  {id:"flow",name:"Why the hold?",brand:"Pineform Works",category:"Manufacturing",
    copy:"A signed order sits idle until Accounts records the advance and the manager sees it.",
    route:"/workshop/",cta:"Release a work order",image:"/media/flow-art.webp",technique:"Custom 3D motion and interface animation."},
  {id:"test",name:"Did it go through?",brand:"Second Bell",category:"Online learning",
    copy:"The connection drops during a test. A retry retrieves the original score.",
    route:"/exam/",cta:"Try the three-question test",image:"/media/test-art.webp",technique:"Custom 3D key animation and a receipt sequence."}
] as const;
export type Film = typeof films[number];
