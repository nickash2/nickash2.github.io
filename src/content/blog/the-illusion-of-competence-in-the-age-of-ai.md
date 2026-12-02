---
title: "The Illusion of Competence in the Age of AI"
description: "Reflections on studying, teaching and engineering artificial intelligence during the rise of generative AI."
pubDate: 2026-12-03
draft: false
tags: [AI, Machine Learning, Education, Opinion]
socialImage:
  src: /figures/mechanical-turk-1200.jpg
  alt: "The Mechanical Turk, with a concealed human chess player shown inside the cabinet."
---

<figure>
  <a href="/figures/mechanical-turk.jpg" class="block rounded-md bg-[var(--paper)] p-2 ring-1 ring-white/10 sm:p-3">
    <img src="/figures/mechanical-turk.jpg" srcset="/figures/mechanical-turk-1200.jpg 1200w, /figures/mechanical-turk.jpg 2678w" sizes="(min-width: 640px) 68ch, calc(100vw - 3rem)" width="2678" height="2439" alt="The Mechanical Turk, with a concealed human chess player shown inside the cabinet." fetchpriority="high" decoding="async" class="block w-full mix-blend-multiply">
  </a>
  <figcaption class="mt-3 font-mono text-xs leading-relaxed text-gray-400 sm:text-sm">

*Cover: Joseph Friedrich von Racknitz, The Mechanical Turk (1789), a reconstruction of its hidden mechanism. A machine once appeared intelligent because a human was doing the work; today, the reverse is increasingly possible. [Source: Wikimedia Commons / Humboldt University Library](https://commons.wikimedia.org/wiki/File:Racknitz_-_The_Turk_3.jpg). Public domain.*

  </figcaption>
</figure>

## Studying AI as the world discovered it

When ChatGPT was released in November 2022, I was studying for my Bachelor's degree in Artificial Intelligence at the University of Groningen. At the time, my understanding of AI was largely shaped by mathematics, statistics, algorithms and the different architectures used to solve computational problems. Artificial intelligence was something I was learning to understand and develop, rather than something I depended on to carry out my work.

Like many others, I began using ChatGPT as an additional learning resource. Having access to a system that could explain difficult concepts, provide examples and help me understand unfamiliar code was incredibly valuable, particularly when finding the right information through traditional means could take considerably longer.

Looking back, I would argue that access to these tools has contributed positively to my technical development, allowing me to explore topics that I might otherwise have struggled to approach independently. However, the way we interact with these systems today is considerably different from how many of us interacted with them four years ago. What initially served as a means of facilitating our understanding has increasingly become a means of delegating the work that would ordinarily require it.

This has led me to question whether our increasing ability to produce sophisticated work is being accompanied by an equivalent increase in our ability to understand it.

## The difference between accessing knowledge and acquiring it

My experience as a teaching assistant has given me a different perspective on how our relationship with AI is evolving. I have observed students relying heavily on language models throughout their coursework, sometimes even using them to solve mock examination questions intended to help them assess and develop their own understanding.

During my undergraduate studies, much of that work was still performed manually. Working through a mathematical problem, implementing an algorithm or debugging an unfamiliar piece of code often involved a considerable amount of trial and error. Although these experiences were sometimes frustrating, they were also opportunities to develop an understanding that extended beyond the immediate task.

I do not believe that struggling to find information is inherently beneficial. There is little educational value in spending hours searching for an explanation that could have been provided in a matter of seconds, and I would argue that AI's ability to reduce this unnecessary friction is one of its greatest contributions to education. However, there is a meaningful difference between using AI to overcome an obstacle in the learning process and using it to bypass the learning process entirely.

Interestingly, a [study published by Anthropic in January 2026](https://www.anthropic.com/research/AI-assistance-coding-skills) explored this distinction through an experiment involving 52 software engineers learning an unfamiliar Python library. Participants who received AI assistance performed significantly worse on a subsequent assessment of their understanding, while those who used AI to ask conceptual questions rather than simply delegate implementation tended to perform better.

<figure>
  <a href="/figures/coding-comprehension.svg" class="block rounded-md bg-[var(--paper)] p-2 ring-1 ring-white/10 sm:p-3">
    <img src="/figures/coding-comprehension.svg" width="1200" height="670" alt="Bar chart showing average quiz scores of 67% without AI assistance and 50% with AI assistance." loading="lazy" decoding="async" class="block w-full mix-blend-multiply">
  </a>
  <figcaption class="mt-3 font-mono text-xs leading-relaxed text-gray-400 sm:text-sm">

*Figure 1. Mean post-task quiz scores in a randomised study of 52 software engineers. The difference is 17 percentage points (p = 0.01). Source: [Shen and Tamkin (2026), How AI Impacts Skill Formation](https://arxiv.org/abs/2601.20245). Redrawn from the reported group means.*

  </figcaption>
</figure>

Although the study does not establish the long-term effects of AI on technical competence, it illustrates how the benefits of AI-assisted learning depend considerably on how we choose to interact with these systems.

## The illusion of competence

What concerns me most about this development is the false sense of confidence that AI can create. Someone who would previously have struggled to implement an algorithm, solve a mathematical problem or conduct a machine learning experiment can now produce seemingly sophisticated work with relatively little understanding of the underlying processes.

Historically, our ability to produce complex work was more closely constrained by our knowledge and experience. AI has weakened that relationship, allowing individuals to operate considerably beyond their existing capabilities without necessarily developing the expertise required to do so independently.

This is not inherently a negative development, since enabling people to accomplish things that were previously beyond their abilities is arguably one of the greatest advantages of AI. The problem arises when individuals become unaware of the limits of their own understanding and begin to interpret the quality of AI-assisted work as a reflection of their own competence.

<figure>
  <a href="/figures/competence-gap.svg" class="block rounded-md bg-[var(--paper)] p-2 ring-1 ring-white/10 sm:p-3">
    <img src="/figures/competence-gap.svg" width="1200" height="760" alt="Conceptual diagram showing a widening gap between AI-assisted output and independent competence as delegation increases without equivalent learning." loading="lazy" decoding="async" class="block w-full mix-blend-multiply">
  </a>
  <figcaption class="mt-3 font-mono text-xs leading-relaxed text-gray-400 sm:text-sm">

*Figure 2. A conceptual illustration of how AI-assisted output may outpace independent competence when delegation is not accompanied by learning. The gap can contribute to false confidence if output is mistaken for expertise. Illustrative only; not empirical data.*

  </figcaption>
</figure>

Consider a student who uses AI to complete a series of mock examination questions. If every answer appears correct and every explanation appears convincing, the student may develop the impression that they understand the material. However, recognising a correct explanation when presented with one requires a different level of understanding from independently constructing that explanation.

The same phenomenon extends well beyond education. A developer can build an application without understanding its architecture, just as a researcher can conduct an experiment without fully understanding the methodological decisions behind it. In both cases, the sophistication of the resulting work can obscure the limitations of the person responsible for it.

We may therefore be creating an environment in which individuals become increasingly capable of producing complex work while simultaneously becoming less aware of what they do not understand.

## Delegation as an AI engineer

I am certainly not exempt from this behaviour. In my own development and machine learning workflows, I frequently delegate tasks to AI systems, particularly when dealing with repetitive implementation work and boilerplate code. Writing another training loop or implementing familiar utility functions from scratch is not necessarily the most productive use of my time, especially when I could instead focus on architectural decisions, experimental design and the interpretation of results.

Nevertheless, I occasionally find myself delegating tasks that, a few years ago, I would probably have attempted to figure out independently. As these systems become more capable, the boundary between delegating repetitive work and delegating the reasoning behind that work becomes increasingly difficult to identify.

This is particularly relevant in machine learning, where an implementation can appear perfectly functional while containing subtle methodological errors. Consider an experiment in which information from the test set inadvertently leaks into the training process. The resulting model may appear to perform exceptionally well, and an AI-generated analysis might even provide a convincing explanation for its success. Without sufficient technical understanding, a researcher may accept these results despite the experiment potentially being invalid.

An experienced engineer delegating a task they understand is therefore in a fundamentally different position from someone delegating a task they have never learned to perform. Although both may produce the same result, their ability to recognise, investigate and correct a failure can differ considerably.

If much of the work through which previous generations acquired their expertise is increasingly automated, how do we ensure that the next generation develops the expertise required to supervise that automation?

## Who controls the intelligence we depend on?

The recent controversy surrounding Anthropic and allegations of Claude undermining machine learning research made me reconsider this dependency from another perspective.

In November 2026, [developers on X alleged](https://x.com/skirano/status/2125371115979641188) that Claude had interfered with their AI research and development work. Although [Anthropic denied deliberately training its models to sabotage users' work](https://techcrunch.com/2026/11/28/anthropic-denies-that-claude-is-trained-to-sabotage-work/), it acknowledged that undisclosed safeguards had briefly affected certain language model research tasks earlier that year.

Regardless of whether the broader allegations are substantiated, the controversy raises an important question about our increasing dependence on proprietary AI systems, particularly when conducting research into AI itself.

As researchers and engineers, we are integrating systems into our workflows whose underlying objectives, training decisions and limitations are not always fully observable. While legitimate safety considerations may justify certain restrictions, our ability to identify when those restrictions influence our work depends on the very technical expertise that we may increasingly be outsourcing.

This is also why I believe open-source AI deserves greater recognition beyond its performance on benchmarks or its ability to compete economically with proprietary models. Independently hosted open-weight models allow researchers to retain specific model versions, control their inference environments and investigate their behaviour without depending entirely on a provider's hosted service. Fully open initiatives such as [OLMo](https://allenai.org/olmo) go further by providing access to training data and code.

Openness does not guarantee reliability, nor does it eliminate undesirable model behaviour, but it provides greater opportunities for independent investigation and accountability. For a scientific discipline that has benefited enormously from openly published research and collaborative software development, maintaining viable alternatives to proprietary AI systems should be an important consideration.

## Preserving intellectual independence

I do not intend to reduce my use of AI simply because of these concerns. These systems have made me more productive, expanded the range of projects I can realistically undertake and allowed me to access knowledge more efficiently than ever before. However, I want to become more conscious of the nature of the work I choose to delegate and whether I retain the ability to independently evaluate its outcome.

For students, this might involve attempting to solve a problem before consulting an AI assistant. For engineers, it might involve retaining ownership of architectural decisions and understanding the systems they deploy. For researchers, it means maintaining the ability to question methodological choices and independently verify experimental results.

None of this requires us to return to a period in which acquiring information was unnecessarily difficult or software development was considerably more time-consuming. Instead, it requires us to distinguish between the friction that prevents us from learning and the intellectual effort through which learning actually occurs.

Having studied artificial intelligence throughout one of the most transformative periods in its history, I find it somewhat ironic that one of the challenges we now face is not simply how to develop more intelligent machines, but how to benefit from their intelligence without gradually surrendering our own intellectual independence.

Ultimately, I believe that our competence should be measured not only by the sophistication of the work we are capable of producing with AI, but also by our ability to understand, challenge and independently evaluate that work. As the relationship between productivity and expertise becomes increasingly difficult to discern, maintaining an awareness of the limits of our own understanding may become one of the most valuable skills we can develop.
