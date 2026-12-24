---
title: Interview Approach
date: 2026-06-08
description: "My thoughts on interview approach, general advice, and a little bit on specific resources for technical questions."
---

I wanted to write down my thoughts on interview approach, general advice, and a little bit on specific resources for technical questions, along with trends I have seen in technical interviews. I kind of got carried away in some sections, luckily this doc is mostly for me.

## The overall picture

Wanted to share some general insights into interviews in general. This is probably stuff you've heard before, but if you haven't maybe this can help.

### Disclaimer

It should be noted that of course my view is necessarily myopic and biased towards my experience and identity. If you are a woman, a member of a visible minority, have a disability, or are otherwise interviewing in a domain that is not typically inhabited by people "like you", there's probably better advice to be given about how to handle yourself to place yourself in the best possible position to be hired (assuming the job is right for you). The one piece of advice I *will* give is not to count yourself out, studies pretty consistently show that women [do count themselves out when men wouldn't](https://www.library.hbs.edu/working-knowledge/breaking-through-the-self-doubt-that-keeps-talented-women-from-leading). I did a little dive into this (in the shallow end) a year ago, maybe I'll find that and link it.

1. Ask lots of questions. It shows interest, and if you ask the right ones it can also give you a better idea of whether this is a place you would see as having a potential future for you. Try to write out a list of questions before the interview to give yourself a head start. If you're curious about what to ask, **I'll try to attach a list of questions I consider but try to think about what you value in a job and work from there.**
2. Most importantly, **be yourself** within professional bounds. Standing out is important, as is establishing a relationship as quickly as possible with the interviewer. I am the type of person who can get carried away talking about a topic I'm passionate about, I wear that on my sleeve. I also know that the interviewer's time is important so I make sure to let them know that I'm open to interruptions. For you this might look different, I am just aware that my personality doesn't always mesh with people and so I like to be forward about it. Funnily enough, interviewers actually appreciate the honesty and it helps them relax with me and vice versa.
3. Know the company, at least a little to be able to ask good contextual questions about the working environment and to evaluate if you're interested in the role. I like [glassdoor](https://www.glassdoor.ca/) for reviews and interview hints but YMMV. It's also good for the inevitable "so, what do you know about our company?" question you'll be asked.

## Social questions

1. Have a story memorable. For me, my stump speech is about my transition from chemistry by automating part of the job, to transition that into a degree in computer science, to working in a startup, leading teams, and finally moving back to an IC role. The important part is to be able to be memorable and to be able to answer questions the interviewer might have about your background. I know a lot of people use the [STAR method](https://capd.mit.edu/resources/the-star-method-for-behavioral-interviews/) for behavioral interviews, this is effective but formulaic. Toss in a bit of motivation and jazz.
2. Have a good reason "why" you want to explore the job. Is it the company? Is it the role? Is it the cause? Is it to improve a technical or social skill (without detracting from your current skills)? Something else?
3. If you've had some time off in between roles, this is going to be tough. I've not been on this side of the fence, but surely everyone will eventually so I can only speak as a hiring manager. I'm sorry if you're going through this; you *will* find something. If you can have a socially "legitimate" reason, great, but not everyone will and that's okay. If you did personal projects or volunteer work or focused on your next steps career-wise between roles, make sure to highlight that - it's important that a prospective employer knows (**briefly**) about the circumstances. You don't need to apologize or dwell on it.
4. Trim the negative, people don't want to hear it unless you can frame it in a hopeful way or use it to pivot into something you are interested in. As with the above.
5. Highlight your strengths. Sometimes candidates go down the rabbit hole on a simple question, but more often the problem is candidates don't talk enough about their experience, skills, or thought process. If you don't know how long of an answer to give, just ask the question, it's in the interviewer's best interest to find the *best possible employee fit*, not the *best interviewee* so they should be in your corner.


## Technical Interviews

In this section we transition from the purely social to the only mostly technical. While it's important to practice this side of things to get the "right" answers, often times it is almost equally important in these interviews to explain your thought process clearly and concisely, and to ask questions along the way. Even an "I'm thinking about solution A or solution B, am I on the right track?" can be used to help give you a technical advantage and again to help establish a relationship with the interviewer.

### Disclaimer

This is the part that is most likely to be out of date from the moment it's written. When I was doing interviews consistently from 2019-2024, LLMs and "AI"-assistance were not nearly at the level of capability or trust that would lead me to have even thought to use them for anything outside of making questions for me to answer (nor did they exist in the early days in any real sense).


### Question Types

The interview landscape looked something like:
- [Intermediate/Senior/Staff]  System design questions:
    - Tell me about a project you're proud of. What was it? What were the design tradeoffs? What would you have done differently?
    - Here is a toy example, tell me how you would design it. Ask as many questions as you need to answer effectively.
    - What are some reasons you might choose technology X over technology Y
- [All] Trivia questions: questions that the interviewer expects you to "just know" the answer to a niche technology
    - Explain how the XXX language memory model works
    - How do you start a thread in the bakcground in XXX language?
    - How would you efficiently ingest high throughput data into database XXX in near real time? eg. Postgres' `COPY FROM`
- [Junior/Intermediate] Comp sci 101: questions that you would expect any CS graduate to know intrinsically
    - Tell me why you would use multiprocessing over multithreading in XXX language, and vice versa.
    - What is the difference between copy by value and copy by reference?
    - Explain the fundamental principles of OOP
- [All] Take home exams
    - Complete a [leetcode](https://leetcode.com) style question using something like [hackerrank](https://www.hackerrank.com/), typically pass/fail. I think these ones are [gone the way of the dodo](https://en.wiktionary.org/wiki/go_the_way_of_the_dodo) thanks to LLMs and [Chegg (rip)](https://www.forbes.com/sites/petercohan/2025/10/29/chegg-stock-down-99-learn-whether-ai-45-layoffs-make-chgg-a-buy/) .
    - Scenario-based, usually solving a question for the company would expect you to solve as a daily task. These ones you'd normally get a follow up interview to explain your answer and for the interviewer to dig into why you made certain decisions. These are, as far as I can tell, going nowhere.
- [All] Coding interviews from most common to least
    - Complete a leetcode style question live in front of your studio audience. Depends on the company but [google](https://youtu.be/we7ba0slWrc?si=i6pLzGo89ek8VPdD&t=168) has a little overview of their current process, but most companies that aren't FANG won't necessarily allow language flexibility so you might need to study up on the language basics ahead of time (at this point LLMs are your friend).
    - Bug bounty and testing. Rarer, but sometimes happens - this one is most of a test of systematically going through the code than anything else. The interviewer is looking for details about how you solve the problem, not just *that* you solve it.
    - Whiteboard question, similar to leetcode but usually shorter and very [algorithmically focused ](https://www.youtube.com/watch?v=XKu_SEDAykw)

## Technical preparation

Technical prep depends on the level.

### Junior/Intermediate

The most important thing you can do is practice problems. Without this practice, the solutions will be more difficult, if not impossible to come up with on the fly. Knowing the *types* of problems you are likely to encounter is critical. Doing data structure and algorithm problems, specifically targeting "easy" and "medium" level questions (although difficulty varies by platform, generally they fall into the same range) will be extremely helpful. I would start with the questions [neetcoode](https://neetcode.io/practice/practice/coreSkills) has in their core skills or [leetcode's 75](https://leetcode.com/studyplan/leetcode-75/). Don't bother with bitwise operations questions, they are unlikely to occur in real life or in the test unless the job is in embedded programming.

The second most important thing you can do is rest. If you get a job interview at this level, it's likely you're cramming in as much studying as possible to a late night. It's a [well know phenomenon](https://www.cdc.gov/niosh/work-hour-training-for-nurses/longhours/mod3/08.html) that sleep impairment causes poor performance.Get some rest!

Below are some resources for each of the categories of problems for this level:

| Category            |                                                                                                                                                                                               Resources                                                                                                                                                                                               | Notes                                                                                                   |
| ------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: | ------------------------------------------------------------------------------------------------------- |
| General (DS&A)      | https://opendatastructures.org/ Intro to data structures<br>http://jeffe.cs.illinois.edu/teaching/algorithms/book/Algorithms-JeffE.pdf intro to algorithms<br>https://www.youtube.com/watch?v=dnklgh85RE0&list=PLY7TEz3ZRQHRp3dDAkYM0j9dczh4qiiN1 Intro to data structures and algorithms<br>https://github.com/EbookFoundation/free-programming-books/blob/main/README.md Free books you can use<br> | These are intended to be reference material, I wouldn't recommend reading or watching the entire thing. |
| Search              |                                                                                                                                                    https://www.khanacademy.org/computing/computer-science/algorithms/binary-search/a/binary-search                                                                                                                                                    | You are unlikely to encounter anything beyond a simple binary search problem at this level              |
| Dynamic Programming |                                                                                                                                                   https://www.youtube.com/watch?v=r4-cftqTcdI MIT opencourseware that always helps me understand DP                                                                                                                                                   | Unlikely at Junior/Intermediate level unless at a FANG company.                                         |



### Intermediate/Senior

If you are interviewing at the senior level, you've been here before. However if it's the first time in a while, and you have some time I'd seriously advise looking at some easier problems from the junior level just to get back in the groove. At this level though you're unlikely to actually see "easy" level problems at a job interview but you might see a slightly harder "medium" level problem or even an easy "hard" problem.

Technical steps vary wildly across companies so I would suggest you ask your contact for the type of exercise ahead of time so you can get some productive practice in. Make sure to ask if the test will be language specific. Many larger companies will accept knowledge of any language but smaller companies typically expect you to have at least a baseline level of knowledge. I would also ask about tool assistance (from Google to ChatGPT), to understand what level of knowledge you'll need as a baseline. If the language/framework is one you are unfamiliar or rusty with, you may want to study at least the basics and practice a few toy examples in it.

In frequency order, I've seen:

1. DS&A questions (see leetcode/neetcode/hackerrank questions)
2. Real-world activity questions (eg. make me a search with type-ahead)
3. System design
4. Bug-bounty type

DS&A questions I think the internet has covered for me.

Real world activity questions are a place I think LLMs will be able to help with coming up with toy examples for, since they're trained on internet data they're likely to spit out something that's fairly frequently mentioned in the dataset. This can even help you to tailor the questions to the job, allowing for more flexibility than any list of questions I could provide would ever achieve (unless I was in the room with you). Like the advise to practice on easier questions first, I would choose to take ideas from the LLM you think you are likely to be able to solve fairly quickly before moving on to harder problems.

Another thing I think people don't get right about technical interviews in general is that they think the problems are difficult to guess ahead of time. The truth is that structured interviews are (anecdotally) pretty predictable. The number of times I've seen candidates fail to explain a system they have designed or built that's relevant to the new job is astounding. There are many variations of the question but they all should land you in a spot where you're able to leverage your priors to help answer them: "Tell me about a project you designed. What was it? What were the components? What worked well?", "What's the system you have built you are most proud of?", "What is a project where you have used skill X, Y or Z? What was the design and what trade-offs did you make?". At this level, you probably don't have a ton of projects that you have dealt with start to finish, but you likely have contributed to projects and understand the trade-offs. Write some of your answers down and do a critical review of your own experience, specifically as it pertains to the relevance (either in direct or transferable skills) to the opportunity.
