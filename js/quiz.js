function initializeQuiz() {
  const root=$("#quiz-root");
  if (!root) return;
  let step=0, score=0;
  const paint=(focus=false)=>{
    if (step===QUIZ.length) {
      root.innerHTML=`<h3 tabindex="-1">${x("Your quiz score","ඔබේ ප්‍රශ්නාවලියේ ලකුණු")} · ${score} / ${QUIZ.length}</h3>
        ${btn(x("Restart quiz","ප්‍රශ්නාවලිය නැවත අරඹන්න"),"data-restart")}`;
      $("[data-restart]",root).addEventListener("click",()=>{step=0;score=0;paint(true);});
      awardStamp("history");
    } else {
      const item=QUIZ[step];
      root.innerHTML=`<p>${x("Question","ප්‍රශ්නය")} ${step+1} / ${QUIZ.length} · ${x("Score","ලකුණු")} ${score}</p>
        <h3 tabindex="-1">${x(item.question)}</h3><div class="quiz-choices">${item.options.map((option,i)=>`<button type="button" class="pill" data-answer="${i}">${x(option)}</button>`).join("")}</div>
        <div class="stack" id="quiz-feedback" aria-live="polite"></div>${btn(x(step+1===QUIZ.length?["See score","ලකුණු බලන්න"]:LABELS.next),"data-quiz-next hidden")}`;
      const next=$("[data-quiz-next]",root);
      const buttons=$$("[data-answer]",root);
      buttons.forEach((button,i)=>button.addEventListener("click",()=>{
        if (!next.hidden) return;
        const correct=i===item.answer;
        if (correct) score++;
        const feedback=$("#quiz-feedback");
        feedback.innerHTML=`<p><strong>${correct?x("Correct","නිවැරදියි"):x("Answer","පිළිතුර")+" · "+x(item.options[item.answer])}</strong></p>${para(item.explanation)}${sourceLink(item.source)}`;
        buttons.forEach(answer=>answer.disabled=true);
        next.hidden=false;next.focus();
      }));
      next.addEventListener("click",()=>{step++;paint(true);});
    }
    if (focus) $("h3",root).focus();
  };
  paint();
}
