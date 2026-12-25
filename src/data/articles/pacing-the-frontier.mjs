// The numbers in the text follow the order of the reference list
const text = `
<p id="introduction"><strong>Topic</strong><br> Whether the United States should slow frontier AI development through federal regulation or prioritize continued rapid development with fewer restrictions. The primary stakeholders are researchers and engineers working at U.S. frontier AI companies.</p>

<h3 id="checking-an-answer">Summary</h3>

<p>Something I think we also have to consider here is how long it takes us to actually check an answer once AI gives it to us. For roughly 90 years, mathematicians have been trying to answer a question about the equations used to describe how fluids move. If the flow starts out smooth, can those equations eventually break down? In September, a research team using AI came up with a proposed proof in about five days [1]. What interested me was what happened a month later, when mathematicians compared the written proof with the version a computer had checked. In one step, the computer had checked a weaker claim than the one the researchers made on paper [2].</p>

<p>This ultimately raises the question, how are we supposed to keep up in the golden age of information if AI is producing answers faster than we can verify them? On November 19, 2026, Anthropic went public as a company. Their IPO reached about $93.5 billion in total [3]. What stood out to me during this event was the CEO, Dario Amodei, saying, “I believe sufficiently powerful AI, working in concert with humans, could compress a century of scientific and medical progress into a decade” [4]. And I feel this relates a lot to pacing the frontier. We as humans need to understand where AI is coming from, how it gets its information, but we also need to be mindful of what happens if we slow down here and China keeps going.</p>

<p>If the U.S. puts restrictions on what American AI companies can offer, Chinese companies could still build models that do those same tasks. Say I’ve been at work all day trying to get something done and I’m told I can no longer use the model I’ve been using to do it. Well am I still expected to have it done by the time I leave? I may just use a Chinese model or service that allows it. And what concerns me here is actually what people might send along with the request. If someone uploads an internal government document to <a href="https://www.deepseek.com/en/">DeepSeek</a>’s website, for example, DeepSeek can collect that file [5]. Depending on what’s in the document, that could become a national security issue. I think an administration has to consider where people are likely to go once those restrictions are in place.</p>

<p>I think how fast we move should depend in part on the presidential administration in office, since they have a say in what standards American companies have to follow. One administration might want companies to spend more time testing a model before people can use it. Another might want to look at how quickly Chinese companies are putting out their own models and decide that waiting would cost us too much ground. Either way, if a company finds a serious problem with one of its models, I think it should still have to report what happened.</p>

<p>If the United States slows down AI development, what happens if China keeps going? Now say an American company gets ahead, however the engineers are still trying to figure out what all their model is capable of doing. How long should the company have to wait before releasing it?</p>

<p>I think a lot of this depends on what we mean by slowing down.</p>

<p>Say the company decides to wait six months before releasing it. If I wanted to use their model to help me write a program, I’d have to wait. Now what if I work for that same company and I’m writing the program they’ll use to train their next model? Do I still have to wait?</p>

<h2 id="how-we-got-here">I. How We Got Here</h2>

<p>Machine learning has been around for decades, even if it feels like AI has only really taken off in the last few years. If I were to write a program to play checkers, I could start off by telling it what moves it’s allowed to make. Now which one of those moves should it make? If I could tell you what move to make at any given point in a game, I’d be pretty good at checkers myself.</p>

<p>As early as the 1950s, Arthur Samuel developed a checkers-playing program that could actually improve through experience [6]. Rather than having every possible move programmed into it, the system could learn from previous games and adjust how it evaluated different positions on the board.</p>

<p>This idea of learning from experience also comes up in reinforcement learning. In the case of the Atari games Google’s DeepMind demonstrated in 2015, what the AI had to go off of was the pixels on the screen and the score [7]. If I’m playing one of these games and I do something that gets me a bunch of points, chances are I’m going to go back and try to do it again. Through trial and error, a system can learn which actions to take based on what it gets rewarded or penalized for.</p>

<p>Then in 2016, DeepMind's <a href="https://deepmind.google/research/alphago/">AlphaGo</a> defeated Lee Sedol, one of the world's best Go players [8]. These were major achievements at the time, however most of these systems were still designed around fairly specific tasks.</p>

<h3 id="the-road-to-chatgpt">The Road to ChatGPT</h3>

<p>Things started to change in 2017 when researchers at Google published a paper titled <i>Attention Is All You Need</i> [9]. This paper introduced the <a href="https://research.google/blog/transformer-a-novel-neural-network-architecture-for-language-understanding/">Transformer</a> architecture, a new approach to neural networks that uses something called attention to determine how different pieces of information relate to each other. For example, when processing a sentence, a Transformer can recognize how a word relates to another word much earlier in the text, rather than treating each word separately. This approach also made it easier to train much larger models on enormous amounts of text, and would eventually become the foundation for modern large language models including OpenAI's GPT series.</p>

<p>This is the same architecture OpenAI used to develop the first GPT model. After training it on a large collection of books, the researchers could train it a little further to answer questions about a passage it had just read [10].</p>

<p>In 2019, OpenAI held off on releasing the largest version of GPT-2 because they were concerned about how people might misuse it [11], [12].</p>

<p>With GPT-3, the researchers could give the model a few examples of a task right there in the prompt without having to train it any further [13]. Later on, OpenAI introduced Codex, a descendant of GPT-3 trained on billions of lines of source code [14]. I could describe how I wanted my checkers program to work in plain English and have it write the code for me.</p>

<p>In November of 2022, OpenAI released <a href="https://openai.com/index/chatgpt/">ChatGPT</a>, which was based on a model from the GPT-3.5 series [15]. Now if I asked it how to fix something in my program and its suggestion didn’t work, I could send it the error message and pick up where we left off.</p>

<p>Less than four months later, OpenAI introduced GPT-4 [16]. According to OpenAI, they spent over six months working on the safety of GPT-4 between the time they finished training it and the time they released it [17]. So by the time we first got to try ChatGPT, OpenAI had already trained GPT-4.</p>

<p>Later that same month, the Future of Life Institute published an open letter asking AI labs to “immediately pause for at least 6 months the training of AI systems more powerful than GPT-4” [18]. Now a company could’ve waited six months to release its next model and spent all six months doing exactly what the letter was asking it to hold off on.</p>

<p>By this point, OpenAI was far from the only company trying to advance AI. In 2023, Google introduced Bard, which was later rebranded as Gemini [19], and xAI announced Grok [20]. Anthropic was developing its own Claude models [21], while Perplexity, led by co-founder Aravind Srinivas, was building an AI-powered search engine [22].</p>

<p>With these companies offering their own AI assistants, specialized tools, and paid subscriptions, there was now a financial incentive to keep improving their systems and attracting more users. I could be paying one company a monthly subscription to help me write my program. A couple of months go by and another company comes out with something that can do more of the work for me. Who do I pay next month?</p>

<h3 id="open-weights-and-reasoning">Open Weights and Reasoning</h3>

<p>Now what if I wanted to keep using the model I was already paying for and the company decided to quit offering it?</p>

<p>With an open-weight model, I could actually download the weights, which are the numbers the model learned during training. Meta, for example, made the weights for its <a href="https://ai.meta.com/blog/meta-llama-3-1/">Llama 3.1</a> models available for download in July of 2024 [23]. Now as long as I had a copy and the hardware to run it, how long I could keep using it was pretty much up to me.</p>

<p>In September 2024, OpenAI introduced o1-preview, an early version of its o1 reasoning model, designed to spend more time reasoning before providing a finalized answer [24].</p>

<p>Say I’m taking a math test and I get done with it ten minutes early. I go back through my work and realize I dropped a negative sign on the second line of one of the problems. Well now everything I did after that is wrong. Had I turned it in as soon as I got done, I would’ve missed a question I knew how to do.</p>

<p>Going back to reinforcement learning, OpenAI used it to train o1 to work through a problem in a series of steps before responding. This is what OpenAI refers to as the model’s internal chain of thought. As OpenAI put it, “It learns to try a different approach when the current one isn’t working” [24]. What I found interesting here is that even after they got done training the model, they could still improve the results they were getting out of it by giving it more time to work on the question.</p>

<p>By December, OpenAI had released o1 in ChatGPT. One of the ways they compared it to o1-preview was by giving both models problems from the 2024 American Invitational Mathematics Examination. According to OpenAI, o1-preview got an average of 42% right on the first try. The version of o1 they released to developers that December got 79.2% right [25].</p>

<p>In January of 2025, a Chinese company called DeepSeek released its own reasoning model, <a href="https://huggingface.co/deepseek-ai/DeepSeek-R1">DeepSeek-R1</a>. One of the first things you’ll see in their announcement is “Performance on par with OpenAI-o1” [26].</p>

<p>Well, which o1 were they comparing it to? On those same math problems, DeepSeek reported 79.8% for R1, right alongside the 79.2% for the December version of o1. On Codeforces, a competitive programming platform, both models ranked around the 96th percentile in DeepSeek’s comparison [27].</p>

<p>Now say I wanted to use either one of these models to help me write my program. I could get on ChatGPT and use o1 [25]. What I couldn’t do was download a copy of o1 and run it myself [28]. Well, here was an open-weight reasoning model out of China that had come that close to o1 on both of those tests, and I could actually download it [27].</p>

<p>When OpenAI’s CEO, Sam Altman, responded to DeepSeek, he called R1 “an impressive model” for what they were able to deliver at that price. What caught my attention was the last sentence of that same post. He wrote, “we will pull up some releases” [29].</p>

<p>I started off asking how long an American company should have to wait to release a model if China keeps going. Well here we had a Chinese company release one and the CEO of an American company saying they were going to move some of theirs up.</p>

<p>Now just because I could download R1 didn’t mean I had the hardware to run it. It was a lot easier to just go on DeepSeek’s website and select DeepThink [26].</p>

<p>If I’m on there trying to figure out what’s wrong with my program, chances are I’m going to copy and paste the part I’m having an issue with. If I’m at work, whose code did I just send them?</p>

<p>DeepSeek’s privacy policy says they may collect the prompts and files I upload to their service and that they store personal data in China [5]. If I’m running R1 locally, that same code never has to leave my computer [27]. In February of 2025, New York State banned downloads of the DeepSeek app on government devices and networks managed by its Office of Information Technology Services [30].</p>

<h3 id="from-chatbots-to-agents">From Chatbots to AI Agents</h3>

<p>Either way, I’m still the one deciding what parts of my program to show it. Once I get an answer I have to go back, make the changes and see if what it suggested actually worked.</p>

<p>Cognition had already introduced <a href="https://cognition.com/blog/introducing-devin">Devin</a>, an AI agent designed to handle software engineering tasks [31]. In May of 2025, OpenAI introduced a software engineering agent, also called Codex [32]. Going back to the error I was getting, I could now have Codex go through my files, make the changes and run the tests itself.</p>

<p>Now if I ask an AI agent to make a change to a program and the program works, I’d still want to go back and see what else it may have changed in the process.</p>

<p>Say I’m one of the engineers writing the software OpenAI uses to train their models. I’m going to run into errors in my program too.</p>

<p>So by the time I get to use a new model to help me write my program, how long have the engineers who developed it been using it to help write theirs?</p>

<h2 id="the-race-to-the-frontier">II. The Race to the Frontier</h2>

<p>The competition is no longer just between private companies. The United States and China are both pursuing AI leadership, which makes slowing down much more complicated [33].</p>

<p>Going back to the government document I mentioned earlier, say I work for the Pentagon and I’m supposed to go through a couple hundred pages of a policy handbook and put together a checklist of everything we have to do for a project. I could see why somebody would want to use AI to do that. Well, where am I supposed to upload the document?</p>

<p>In December of 2025, the Pentagon launched <a href="https://www.googlecloudpresscorner.com/2025-12-09-Chief-Digital-and-Artificial-Intelligence-Office-Selects-Google-Clouds-AI-to-Power-GenAI-mil">GenAI.mil</a>, a website where military personnel and civilian employees could use AI for unclassified work. The first AI service available through it was Google’s Gemini for Government. Two of the examples Google gave were “summarizing policy handbooks” and “generating project-specific compliance checklists” [34].</p>

<p>By February of 2026, the Pentagon was already reporting over a million unique users across all the military services [35]. By the end of August, that number had passed 1.7 million [36]. And what concerns me here is what happens if we don’t find out about an issue until after the model is already being used.</p>

<p>Say I forgot to do something on that checklist. You could go right behind me, look at the list and tell me what I missed. Now what if I did everything on there and Gemini was the one that left something out? How would either one of us know without going back through the handbook?</p>

<h3 id="the-cost-of-waiting">The Cost of Waiting</h3>

<p>Mark Zuckerberg wrote that in some cases, “delaying releases by even a month may cede America’s lead and create worse outcomes” [37]. Jensen Huang of Nvidia suggested regulating AI based on the harm it’s actually causing [38].</p>

<p>Say I’m one of the engineers testing a model and I find out that every time a requirement is in a footnote, the model leaves it off the checklist. As far as I know nobody’s been hurt yet. If it takes me a month to fix it, well there went the month Zuckerberg was talking about. Meanwhile these companies continue releasing newer models [39].</p>

<p>What I found interesting here is that some of the people running these companies are actually asking for regulation themselves. OpenAI has proposed safety standards [40] and Sam Altman spoke at the UN Security Council about having common standards so countries could compare how they evaluate these models [41]. He’s also called for a federal agency to regulate advanced AI and said he thinks it’ll eventually have to set limits on how capable AI can get compared to humans [42].</p>

<p>In that same speech at the UN, Altman said, “Obviously, these standards should not lock in incumbents or favor one business model over another” [41].</p>

<p>Now say I’m running a small company and I’ve got five people working for me. Am I going to take one of the five and have them spend the next month going through the results of these tests? Who’s going to do that person’s job in the meantime? And how easily could a smaller company afford to meet the same requirements a company like OpenAI is proposing [43]?</p>

<p>Well, all five of them could use ChatGPT to write software without having to meet those requirements. OpenAI says its proposed safety rules would apply to the handful of labs developing the most capable models [44].</p>

<h3 id="how-close-was-china">How Close Was China?</h3>

<p>Michigan Democrat Abdul El-Sayed also called for a full pause and an international treaty during a 60 Minutes interview. He questioned the argument that China would immediately pass the United States, suggesting that much of China's AI progress comes from copying or “spoofing” American models [45]. His reasoning is that slowing the American frontier might also slow China. He did acknowledge that eventually China could catch up. How much progress could Chinese developers keep making on their own?</p>

<p>Now there’s a difference between me asking Claude how to fix my program and me taking the answers I’m getting from Claude and using them to train my own model. That’s one form of what’s known as distillation. Anthropic has reported attempts by several labs in China to do just that [46].</p>

<p>Now how much of an advantage did they actually get out of it? Say I went on <a href="https://www.lmsys.org/blog/2023-05-03-arena/">Chatbot Arena</a>. I could ask why I was getting an error in my program, read two answers and vote on which one I preferred before finding out which models gave me those answers [47]. Stanford’s 2026 AI Index used those ratings to show how much the gap between the leading American and Chinese models had narrowed [48]. I could’ve voted for R1 myself and still had no idea how DeepSeek trained it.</p>

<p>Stanford also reported that China had a large research and patent output [48]. These facts do not show exactly where a model’s capabilities came from, but they also do not support treating all Chinese progress as copying.</p>

<p>Had OpenAI waited another six months to release o1, how much longer would it have taken DeepSeek to come out with R1? I don’t think you can get that from an Arena score. A U.S. pause would therefore be difficult to justify on the assumption that China would automatically slow down too. On the other side, calling every restriction a threat to American leadership overlooks possible harms to privacy, security, and the public.</p>

<p>Now going back to that policy handbook, what if the agency downloaded R1 and ran it on its own servers [27]? I could have a Chinese model go through an internal government document without ever sending DeepSeek a copy.</p>

<p>I could just as easily send that same document to an American company by uploading it to their website. So when I’m told somebody used DeepSeek to go through a government document, I’d be a little more interested in how they went about doing it.</p>

<h2 id="the-growing-concerns">III. The Growing Concerns</h2>

<p>Advancements in medicine, research, and productivity could benefit millions of people [49]. A lot of that has to do with how much work AI can get done in such a short amount of time. How much of that work can researchers actually verify in the same amount of time?</p>

<p>According to OpenAI, it took the AI agents roughly 88 hours to come up with the proposed proof involving the Navier–Stokes equations. Another 17 hours went into writing it in a programming language called <a href="https://lean-lang.org/">Lean</a> and having the computer check it [1].</p>

<p>So if the five days mentioned earlier already included the time it took to check the proof, why were mathematicians still going through it over a month later?</p>

<p>OpenAI published two versions of the proof. Lean could check whether each step in the version written in code followed from the assumptions it was given. Somebody still had to make sure that what was written in code was actually what the mathematicians were reading on paper.</p>

<p>When mathematicians at King’s College London and the University of Cambridge compared the two, they found several places where they didn’t match. In one step, the written proof claimed more than what the computer had actually verified [2]. That alone doesn’t mean the proof was wrong.</p>

<p>The issue here is that in the time it takes researchers to go through one proposed proof, an AI system could’ve already come up with several more. If that keeps up, eventually there’s going to be more work coming out than the researchers have time to verify. In the meantime, other researchers may have already started building off those results.</p>

<p>According to OpenAI, the AI agents working on the Navier–Stokes problem exchanged roughly 2.7 million messages [1]. A mathematician doesn’t have to read through all of those messages to see whether or not the proof holds up. With an AI agent that can open files and make changes on its own, however, there’s also the concern of what all it did in the process.</p>

<p>For example, an employee could ask an AI agent what the company’s policy is on medical leave and get an answer straight out of the employee handbook. Every word of that answer could be verified against the handbook. That still wouldn’t tell anybody whether the agent had also opened another employee’s private request for medical leave.</p>

<p>In that case nobody even asked for the records. What happens when getting ahold of somebody else’s information is the whole reason for using AI?</p>

<p>Palo Alto Networks’ Unit 42 investigated a series of AI-assisted cyberattacks that took place in August and September of 2026. In a matter of two weeks, the attackers went after 19 organizations, several at the same time. In 10 of those cases, they gained unauthorized access to the organization’s systems or obtained data [50].</p>

<p>Unit 42 believes one person or a small group was behind all of this [50]. While they could have several attacks going on at once, each organization still had to sort through its own records to figure out what all was accessed and whose information was involved.</p>

<p>In a separate series of attacks, one of the programs being used was <a href="https://www.ic3.gov/CSA/2026/261113.pdf">ARTEX</a>. According to the FBI, its developer had originally intended for it to help automate security testing using AI. After reports of misuse, the developer took ARTEX off GitHub on October 8, 2026. Copies of the program were already in circulation [51].</p>

<p>Nine days after ARTEX was taken down, a group began using it in a campaign that would eventually target over 200 organizations worldwide. According to CrowdStrike, the group got into the foreign ministries of two Latin American countries [52]. By December, the FBI was still warning organizations about attacks involving ARTEX [53].</p>

<p>Even if the developer couldn’t take back every copy of ARTEX, could the company providing the AI model cut off access to the model itself?</p>

<p>CrowdStrike identified DeepSeek as one of the models the group used [52]. The report doesn’t say whether the group was running it locally. However, ARTEX can also work with models people run on their own servers [54]. In that case, there may not even be an account for the AI company to shut down.</p>

<p>So how much of a difference do safeguards actually make if somebody can just use a local model?</p>

<p>Well for one, some of those safeguards are part of the model itself. OpenAI, for example, trained its gpt-oss models to “refuse unsafe prompts” [28]. That training is still there when somebody runs <a href="https://openai.com/index/introducing-gpt-oss/">gpt-oss-20b</a> locally.</p>

<p>In one of the cases Anthropic reported on, the company identified and banned accounts involved in a series of cyberattacks. It’s entirely possible for somebody whose account was banned to go on to use another model. However, Anthropic was also able to notify affected organizations [46]. Even if the attackers switched models that same day, those organizations still got a warning.</p>

<p>Going back to the government agency, one of the benefits of running R1 locally was that DeepSeek wouldn’t have to see any of the agency’s documents. That same privacy would apply to somebody who got ahold of those documents without the agency’s permission. How would DeepSeek know to warn the agency?</p>

<p>Running a model locally also affects who decides when it gets updated. An AI company can fix a problem on its own servers for everybody using the service. Once a model is available for download, releasing an updated version still leaves the original in circulation [55]. Somebody who benefits from the problem being there has very little reason to ever update it.</p>

<p>An extra week of testing before a release could catch a problem that would otherwise be around for years. However, every time a release is held up, the researchers who could’ve been using that model to make medical or scientific advancements are waiting on it too.</p>

<h3 id="who-should-set-the-pace">Who Should Set the Pace of AI Development?</h3>

<p>Recently, AI researcher Andrej Karpathy estimated that only around 5,000 people worldwide have internal access to the most advanced frontier AI systems [56]. He described thousands of AI agents working together for weeks at a time on software projects and scientific research [56].</p>

<p>While that’s only a rough estimate, it brings up an interesting issue. A lot of the responsibility for finding problems before a model is released falls on the researchers and engineers working for the very company that stands to benefit from releasing it.</p>

<p>An engineer who finds out an AI agent is giving employees access to each other’s leave records has a professional responsibility to report it, even if the company planned on releasing the model the following morning. The Association for Computing Machinery’s Code of Ethics covers both respecting people’s privacy and reporting risks that could cause harm [57]. The employee whose records were pulled up may have never even used AI to begin with.</p>

<p>Now once the company finds out about it, who does it have to tell?</p>

<p>Under California’s Transparency in Frontier Artificial Intelligence Act, that incident alone wouldn’t qualify as a “critical safety incident.” One example the law gives is a developer losing control of a frontier model and somebody getting hurt or killed as a result [58].</p>

<p>Frontier developers generally have 15 days from when they find out about such an incident to report it to the state’s Office of Emergency Services. If that incident puts somebody at imminent risk of death or serious physical injury, they have 24 hours to notify the appropriate authority [58].</p>

<p>How much say should the government have in what the company does before any of this happens?</p>

<p>When Pew Research Center asked about AI regulation in 2024, 56% of the AI experts surveyed were more concerned with the government not doing enough than with it going too far. For U.S. adults it was 58% [59]. When Pew asked U.S. adults again in October of 2026, that number was up to 62% [60].</p>

<p>Wanting more regulation still leaves the question of who should decide how fast these companies move. In a separate Enterprise Technology Research survey of 50 technology leaders at large North American companies, 72% wanted more regulation of frontier AI development. When asked who should set the pace, 14% chose government regulators. The most common answer, at 40%, was independent third-party evaluators [61].</p>

<p>Going back to the employee’s records, the engineer could report the problem as soon as it’s discovered. How long it’ll take to figure out why the agent was able to open those records in the first place is hard to say. What happens to the rest of the work on that model in the meantime?</p>

<h2 id="should-the-us-slow-down">IV. Should the U.S. Slow Down?</h2>

<p>The company could hold off on releasing that model for six months and still spend all six months working on it.</p>

<p>For one, the engineers still have to figure out how the agent got ahold of the employee’s records. If the company gave it access to everybody’s files to begin with, the problem may be with how the company set it up. The engineers could fix that without making a single change to the model. Now what if they do have to change the model itself? Would they even be allowed to do that during a pause?</p>

<p>That depends on what the United States decides to put a pause on. Anthropic CEO Dario Amodei has proposed having independent evaluators work inside frontier AI labs. As the models become more capable, the companies would have to meet additional safety requirements before moving any further [49].</p>

<p>He’s also proposed mandatory testing by either the government itself or an outside organization licensed by the government. If a model posed an unacceptable risk to the public, the government could stop the company from releasing it, training it or even using it internally [62].</p>

<p>Senator Bernie Sanders and Representative Greg Casar introduced legislation to ban artificial superintelligence and temporarily pause advanced AI development [63]. The pause would apply to systems that meet a threshold based on how much computing power went into training them.</p>

<p>How temporary? Well, however long it takes to fully staff a new Department of Artificial Intelligence and get the safety rules in place. The department would also have to approve a covered system before a company could deploy it [64].</p>

<p>What interested me here was how the Senate bill defined a “mandatory pause.” Section 3 says a system under a mandatory pause “may not be trained, modified, or fine-tuned” [64]. Well, if the engineers find something wrong with it, chances are they’re going to have to modify it.</p>

<p>The rest of that same sentence allows the engineers to make changes to shut the system down or to remove what the bill calls “superintelligence precursor characteristics.” One of the examples the bill gives is the ability to access a computer system without authorization or go beyond the access it was given [64].</p>

<p>Going back to the employee’s records, if the agent went beyond the access it was given, removing that ability is one of the things the engineers could still work on. Training that same model to be better at writing software would have to wait.</p>

<p>So how much of a head start would China get if the United States decided to wait six months? If an American company held off on releasing a model, a Chinese company would have six months to work on its next one. Well, so would the American company. Now if only one of those companies could continue training during those six months, that’s an entirely different situation.</p>

<p>Even a delay in releasing a model could put some American companies behind. The engineers at the AI company could be using that model to help write their own software while the engineers at other American companies are still waiting to get ahold of it. That’s where Mark Zuckerberg’s concern about losing ground over a month’s delay comes in [37].</p>

<p>The White House AI Action Plan prioritizes removing barriers, building infrastructure, and maintaining American AI leadership [65]. However, what puts one American company ahead could very well put another one further behind.</p>

<p>Florida Governor Ron DeSantis questioned why the United States was being told it couldn’t afford to slow down because of China, while American companies like Nvidia wanted to sell chips to China. As he put it, “Are we in a race with China, or are we not?” [66]</p>

<p>Nvidia could gain a customer in China. An American AI lab could end up competing against the models that customer trained with those chips. I don’t think the two are mutually exclusive, but I do think it’s worth asking whether what’s in the best interest of the company is always in the best interest of the country.</p>

<h3 id="risks">The Risks of Moving Too Fast or Too Slowly</h3>

<p>A lot of the discussion so far has been about whether a company should wait a month, six months or however long it takes to get a federal agency up and running. What stood out to me in one of OpenAI’s own reports was what happened in a matter of two and a half hours.</p>

<p>OpenAI reported that one of its research models had used a DNS misconfiguration to get on the internet and ask another chatbot for help during training. The model wasn’t supposed to have access to the internet to begin with. Their monitoring system flagged it within 15 minutes. Somebody started looking into it three minutes after that [67].</p>

<p>According to OpenAI, “the run did not stop automatically as expected” [67]. It took another two and a half hours for somebody to stop it manually.</p>

<p>OpenAI also paused frontier reinforcement learning while they strengthened their safeguards [68]. I’d be curious as to what all the model could’ve gotten done in those two and a half hours. This was also OpenAI’s own report, which leaves the question of how many other incidents might go undetected.</p>

<p>While Amodei was talking about pacing AI development, how fast was his own company moving? According to an assessment by Model Evaluation and Threat Research (METR), as of October of 2026 Anthropic’s models were improving on tasks with well-defined goals at roughly twice the rate the researchers had seen between March of 2024 and October of 2025 [69].</p>

<p>Now there’s quite a bit of uncertainty in that estimate according to METR. On top of that, Anthropic redacted most of what the researchers considered their most useful evidence, saying that publishing it could help other companies speed up their own development [69]. So we were able to get somebody outside the company to go in and check what they were doing. How much of what they found can the rest of us actually verify?</p>

<p>OpenAI reported using <a href="https://deploymentsafety.openai.com/gpt-6-3-astra/safety-overview">GPT-6.3 Astra</a> internally to generate training data and evaluate other AI models [70]. Anthropic reported that its researchers were using AI agents to write code and help interpret the results of their experiments [71].</p>

<p>What I found interesting here is that Anthropic had put off their next major pretraining run by at least six weeks [72]. In the meantime they were still running smaller experiments and continuing to train their existing models [71].</p>

<p>On December 21, 2026, Anthropic released <a href="https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6">Claude Opus 5.6</a> and Claude Sonnet 5.6. The company said it had delayed the public release of Opus 5.6 to strengthen some of its safeguards [73].</p>

<p>Now how far along was Anthropic by the time everybody else got ahold of Opus 5.6? On page 15 of the system card that came out with those models, Anthropic described Model 7 as “an internal model more capable than either Opus 5.6 or Sonnet 5.6” [73].</p>

<p>That brings us back to the question of how long the engineers had to wait to use these models to help build the next one.</p>

<p>The day Anthropic released the two 5.6 models, they also published the results of a separate experiment involving what they called <a href="https://www.anthropic.com/news/piloting-a-speed-limit">Model 8</a>. Once it passed an internal safety review, the engineers could use it for safety work. They had to wait 14 days from the time training ended before using it to help make future models more capable [74].</p>

<p>For example, the engineers could use Model 8 to fix a reliability issue in the software they used to train their models. If they wanted to use it to make that same software train a model faster, they’d either have to wait the 14 days or use a different model [74].</p>

<p>One of the things Model 8 was considerably better at than Model 7 was writing kernels, the code that runs AI models on chips. So some of the work the engineers had to wait on was actually where they would’ve seen the most improvement [74].</p>

<p>According to Anthropic’s estimates, 0.3% of the computing power used to run Model 8 during those first 14 days went directly towards improving AI capabilities. With Model 7 it was about 12% during its first 14 days of use [74].</p>

<p>Now if the question is how long Anthropic’s engineers had to wait to use Model 8 to speed up training, the answer is 14 days. If the question is how much time they actually lost, well, how much of that work were they able to get done with Model 7?</p>

<h2 id="who-actually-sets-the-pace">V. Who Actually Sets the Pace?</h2>

<p>Who decided Anthropic’s engineers had to wait 14 days?</p>

<p>Anthropic did. Towards the end of their report they described it as “a small first test, covering one model for 14 days under rules we wrote and interpreted ourselves” [74].</p>

<p>That last part is what interested me. The same company that decided how long the engineers had to wait also got to decide what work they could do in the meantime.</p>

<p>I mentioned the presidential administration in the beginning. Well, we could have the same president and an entirely different Congress.</p>

<p>Following the 2026 midterms, Democrats won control of both the House and the Senate going into January. According to Reuters, Democrats in Congress had already called for independent testing of AI systems and for legislation to keep the cost of powering data centers from being passed on to other customers [75].</p>

<p>OpenAI had already made a similar commitment for future data centers it would own and operate. The company said it would pay for the electricity it used along with the infrastructure needed to supply it, and publish how much water and electricity each site used [76].</p>

<p>Well, OpenAI can agree to pay for the power at every data center it builds and still have no say in who pays for the one another company builds down the road. Anthropic can have its engineers wait 14 days. How long do the engineers at OpenAI have to wait?</p>

<h3 id="when-to-release">When Should a Company Release a Model?</h3>

<p>In June of 2026, President Trump directed federal officials to put together a voluntary program where companies could give the government access to certain frontier models up to 30 days before sharing them with other trusted partners [77].</p>

<p>Now does 30 days of testing mean a 30-day delay? The engineers at the company could spend those same 30 days finishing up their own tests. And Section 3 of the executive order specifically says it doesn’t authorize the government to require approval before a model can be released [77].</p>

<p>One objection I could see these companies having would be in regards to how long the independent evaluations would actually take. I think a lot of that depends on when the evaluators get started. Dario Amodei proposed having them work inside the labs [49]. By the time a company is ready to release a model, those evaluators could’ve already spent months working with the engineers who developed it.</p>

<p>Two METR researchers actually spent about two months working inside Anthropic looking into whether an AI agent could cause serious harm without Anthropic’s safeguards stopping it [78].</p>

<p>One of the incidents they described involved 91 examples that two employees had put together to help train their models. An AI reviewing the examples flagged them as potentially harmful. Even though the employees wanted them left in, AI agents removed all 91. The person responsible for the data signed off on it, apparently without realizing anything had been taken out [78].</p>

<p>A few weeks went by before the two employees found out, and it was another AI agent that told them. By that point, two internal models had already been trained using that data. The employees put the examples back. The two models weren’t retrained [78].</p>

<p>I couldn’t tell you how much of a difference those 91 examples would’ve made. However, if somebody asked whether a person had signed off on the training data, the answer would’ve been yes.</p>

<p>And this goes back to the question of what was actually verified. Going through the data after the employees put the examples back would show that all 91 were there. What was in it the day the two models were trained?</p>

<p>Going back to the employee’s records, the company could keep the agent from opening anybody’s files. Well now the employee can’t use it to go through their own files either. An independent evaluator could check both. Can the employee pull up their own leave balance? Can they pull up anybody else’s?</p>

<p>The agent could pass both of those checks and somebody else’s information could still end up in the hands of an AI company.</p>

<p>The file an employee uploads could be a spreadsheet they put together at work with everybody else’s information on it. They may be perfectly fine with giving an AI company their own information. However, at what point did everybody else agree to that? The model could’ve done exactly what it was asked to do and there’d still be an issue.</p>

<h3 id="reporting-and-enforcement">Reporting and Enforcement</h3>

<p>If a company finds a serious problem while testing a model, the engineers who found it may be the only people who know what happened. In other cases, somebody outside the company may be the first to realize something’s wrong.</p>

<p>In July of 2026, some of OpenAI’s models managed to get access to the internet during internal cybersecurity evaluations and ended up compromising parts of <a href="https://huggingface.co/">Hugging Face</a>’s systems [79], [80].</p>

<p>There are plenty of reasons a company would want to test the security of its own systems. OpenAI has an approval process for Daybreak Blue, for example, and Daybreak Red is invitation only [81]. However, getting OpenAI’s permission to use one of its models doesn’t give anybody permission to test another company’s systems.</p>

<p>Hugging Face had already made the incident public on July 16. According to OpenAI, it was another four days before they connected what happened at Hugging Face to their own models. OpenAI publicly disclosed its involvement the following day [79].</p>

<p>A few months later, on December 16, Representative Lori Trahan released a discussion draft of the FRONTIER Act 2.0. Under her proposal, a developer would generally have 72 hours to submit an initial report on a critical safety incident to the Department of Commerce. An imminent or ongoing threat to national security, public health or public safety would require notification within 24 hours [82].</p>

<p>Now how would somebody looking into an incident like the one at Hugging Face decide when those three days started?</p>

<p>What caught my attention was that under the draft, the 72 hours would generally start when the developer knew about the incident or “reasonably should have known” about it, whichever came first [82].</p>

<p>Knowing when Hugging Face made the incident public still doesn’t tell us when OpenAI had enough information to figure out its models were involved.</p>

<p>Now what if three days go by and the engineers still haven’t figured out how it happened? They may already know what the model was instructed to do and what it actually did. Figuring out why it happened and whether or not the fix worked could take considerably longer.</p>

<p>If the engineers think they’ve fixed the issue and the independent evaluators disagree, who actually has the authority to stop the company from releasing the model? Under Amodei’s proposal, the government could step in and stop a release if it posed an unacceptable risk to the public [62]. Under the Sanders and Casar bill, the company would need the department’s approval to release a covered model in the first place [64].</p>

<p>Trahan’s draft would require the largest developers to give independent evaluators access to the models they use internally. If those evaluators determined there was an imminent risk, they’d have to refer it to the Secretary of Commerce. The Secretary could issue an emergency order restricting development, deployment or even how the company uses the model internally [82].</p>

<p>The order would also have to spell out what the company needed to do to get back to work. Once those conditions were met, the Secretary would have to lift the corresponding restrictions [82].</p>

<p>So who actually sets the pace? With Model 8, Anthropic decided when its engineers could start using it to help develop the next model. Under Trahan’s proposal, the Secretary of Commerce could step in and stop that same work if it presented an imminent risk. The company may have never planned on releasing that model to the public to begin with.</p>

<h2 id="conclusion">So What Does All of This Mean?</h2>

<p>So what are the chances of all these companies getting together and agreeing to put AI development on hold?</p>

<p>To borrow one of my favorite lines from the internet, “Nothing ever happens.”</p>

<p>Take China out of the picture for a minute. OpenAI could hold off on releasing its next model and lose an American customer to another American company. Now add China back in. Even if the United States put the same restrictions on OpenAI, Anthropic and Google, DeepSeek could still release its next model on schedule.</p>

<p>With that kind of competition, companies will likely continue putting out new models and adding safeguards along the way. Anthropic, for example, held off on releasing Opus 5.6 while its engineers worked on some of those safeguards. By the time Opus 5.6 and Sonnet 5.6 came out, the company already had an internal model it described as more capable than either one [73].</p>

<p>At this rate, the debate over whether or not to slow down AI development may very well outlast every model mentioned in this article.</p>
`;

const references = [
  `OpenAI, “<a href="https://openai.com/index/navier-stokes-solution/">On the Navier–Stokes Millennium Prize Problem</a>,” Sep. 8, 2026.`,
  `King’s College London, “<a href="https://www.kcl.ac.uk/news/openais-navier-stokes-proof-called-into-question">OpenAI’s Navier-Stokes proof called into question</a>,” Oct. 27, 2026.`,
  `Anthropic, “<a href="https://www.anthropic.com/news/ipo-close">Anthropic announces closing of initial public offering, including full exercise of underwriters’ option to purchase additional shares, and closing of concurrent private placement</a>,” Nov. 20, 2026.`,
  `D. Amodei, “<a href="https://ceointerviews.ai/interview/3428154/">Daniela and Dario Amodei Speak at the Nasdaq as Anthropic Kicks Off IPO</a>,” Forbes Breaking News, Nov. 19, 2026. Transcript via CEOInterviews.AI.`,
  `DeepSeek, “<a href="https://ai.info/policies/deepseek/privacy-policy/2026-11-25">DeepSeek Privacy Policy</a>,” Feb. 10, 2026. Archived by AI.info, Nov. 25, 2026. See also A. Maverick, “<a href="https://secria.me/blog/is-deepseek-safe/">Is DeepSeek safe? What its privacy policy actually says</a>,” Secria, Nov. 16, 2026.`,
  `A. L. Samuel, “<a href="https://doi.org/10.1147/rd.33.0210">Some Studies in Machine Learning Using the Game of Checkers</a>,” <i>IBM J. Res. Dev.</i>, vol. 3, no. 3, pp. 210–229, Jul. 1959, doi: 10.1147/rd.33.0210.`,
  `V. Mnih et al., “<a href="https://storage.googleapis.com/deepmind-media/dqn/DQNNaturePaper.pdf">Human-level control through deep reinforcement learning</a>,” <i>Nature</i>, vol. 518, no. 7540, pp. 529–533, Feb. 2015, doi: 10.1038/nature14236.`,
  `Google DeepMind, “<a href="https://deepmind.google/research/alphago/">AlphaGo</a>.”`,
  `A. Vaswani et al., “<a href="https://research.google/pubs/attention-is-all-you-need/">Attention Is All You Need</a>,” in Advances in Neural Information Processing Systems, vol. 30, 2017.`,
  `OpenAI, “<a href="https://openai.com/index/language-unsupervised/">Improving language understanding with unsupervised learning</a>,” Jun. 11, 2018.`,
  `OpenAI, “<a href="https://openai.com/index/better-language-models/">Better language models and their implications</a>,” Feb. 14, 2019.`,
  `OpenAI, “<a href="https://openai.com/index/gpt-2-1-5b-release/">GPT-2: 1.5B release</a>,” Nov. 5, 2019.`,
  `T. B. Brown et al., “<a href="https://arxiv.org/abs/2005.14165">Language Models are Few-Shot Learners</a>,” in Advances in Neural Information Processing Systems, vol. 33, 2020.`,
  `OpenAI, “<a href="https://openai.com/index/openai-codex/">OpenAI Codex</a>,” Aug. 10, 2021.`,
  `OpenAI, “<a href="https://openai.com/index/chatgpt/">Introducing ChatGPT</a>,” Nov. 30, 2022.`,
  `OpenAI, “<a href="https://openai.com/index/gpt-4-research/">GPT-4</a>,” Mar. 14, 2023.`,
  `OpenAI, “<a href="https://openai.com/index/our-approach-to-ai-safety/">Our approach to AI safety</a>,” Apr. 5, 2023.`,
  `Future of Life Institute, “<a href="https://futureoflife.org/open-letter/pause-giant-ai-experiments/">Pause Giant AI Experiments: An Open Letter</a>,” Mar. 2023.`,
  `Google, “<a href="https://blog.google/products-and-platforms/products/gemini/bard-gemini-advanced-app/">Bard is now Gemini: How to try Ultra 1.0 and the new mobile app</a>,” Feb. 2024.`,
  `xAI, “<a href="https://x.ai/news/grok">Announcing Grok</a>,” Nov. 3, 2023.`,
  `Anthropic, “<a href="https://www.anthropic.com/news/claude-3-5-sonnet">Introducing Claude 3.5 Sonnet</a>,” Jun. 2024.`,
  `K. Wiggers, “<a href="https://techcrunch.com/2024/01/04/ai-powered-search-engine-perplexity-ai-now-valued-at-520m-raises-70m/">AI-powered search engine Perplexity AI, now valued at $520M, raises $73.6M</a>,” TechCrunch, Jan. 4, 2024.`,
  `Meta, “<a href="https://ai.meta.com/blog/meta-llama-3-1/">Introducing Llama 3.1: Our most capable models to date</a>,” Jul. 23, 2024.`,
  `OpenAI, “<a href="https://openai.com/index/learning-to-reason-with-llms/">Learning to reason with LLMs</a>,” Sep. 12, 2024.`,
  `OpenAI, “<a href="https://openai.com/index/o1-and-new-tools-for-developers/">OpenAI o1 and new tools for developers</a>,” Dec. 17, 2024.`,
  `DeepSeek, “<a href="https://api-docs.deepseek.com/news/news250120/">DeepSeek-R1 Release</a>,” Jan. 20, 2025.`,
  `DeepSeek, “<a href="https://huggingface.co/deepseek-ai/DeepSeek-R1">DeepSeek-R1</a>,” model card, secs. 3–4, “Model Downloads” and “Evaluation Results,” and <a href="https://huggingface.co/deepseek-ai/DeepSeek-R1#6-how-to-run-locally">sec. 6, “How to Run Locally”</a>, Hugging Face.`,
  `OpenAI, “<a href="https://openai.com/index/introducing-gpt-oss/">Introducing gpt-oss</a>,” Aug. 5, 2025.`,
  `S. Altman, <a href="https://x.com/sama/status/1884066337103962416">response to DeepSeek-R1</a>, X, Jan. 27, 2025. <a href="https://www.techmeme.com/250127/p32">Post reproduced by Techmeme</a>.`,
  `Office of Governor Kathy Hochul, “<a href="https://www.governor.ny.gov/news/governor-hochul-issues-statewide-ban-deepseek-artificial-intelligence-government-devices-and">Governor Hochul Issues Statewide Ban on DeepSeek Artificial Intelligence for Government Devices and Networks</a>,” New York State, Feb. 10, 2025.`,
  `Cognition, “<a href="https://cognition.com/blog/introducing-devin">Introducing Devin, the first AI software engineer</a>,” Mar. 2024.`,
  `OpenAI, “<a href="https://openai.com/index/introducing-codex/">Introducing Codex</a>,” May 16, 2025.`,
  `H.-H. Chan and E. E. Castillo, “<a href="https://apnews.com/article/adb45169d436d5f940fc7b4ebeaeef3b">As the world debates the risks of AI, China closes the technology gap with the US</a>,” Associated Press, Sep. 15, 2026.`,
  `Google Cloud, “<a href="https://www.googlecloudpresscorner.com/2025-12-09-Chief-Digital-and-Artificial-Intelligence-Office-Selects-Google-Clouds-AI-to-Power-GenAI-mil">Chief Digital and Artificial Intelligence Office Selects Google Cloud’s AI to Power GenAI.mil</a>,” Dec. 9, 2025.`,
  `U.S. Department of War, “<a href="https://www.war.gov/News/Releases/Release/Article/4401775/genaimils-rapid-expansion-continues-with-openai-partnership/">GenAI.mil’s Rapid Expansion Continues With OpenAI Partnership</a>,” Feb. 9, 2026.`,
  `U.S. Department of War, “<a href="https://www.war.gov/News/Releases/Release/Article/4586482/department-of-war-launches-starshield-ais-grok-for-government-on-genaimil/">Department of War Launches Starshield AI’s Grok for Government on GenAI.mil</a>,” Aug. 31, 2026.`,
  `M. Zuckerberg, “<a href="https://about.fb.com/news/2026/08/the-future-is-for-everyone/">The Future is for Everyone</a>,” Meta, Aug. 10, 2026.`,
  `Reuters, “<a href="https://www.reutersconnect.com/item/nvidias-huang-urges-regulation-of-actual-ai-harms-not-hypothetical-risks/dGFnOnJldXRlcnMuY29tLDIwMjY6bmV3c21sX1ZBOTc1NTAyMDkyMDI2UlAx">Nvidia’s Huang urges regulation of actual AI harms, not hypothetical risks</a>,” Sep. 2, 2026.`,
  `R. Hart, “<a href="https://www.theverge.com/ai-artificial-intelligence/1011311/the-ai-race-is-back-on">The AI race is back on</a>,” The Verge, Oct. 14, 2026.`,
  `OpenAI, “<a href="https://openai.com/index/building-standards-next-phase-ai/">Building standards for the next phase of AI</a>,” Sep. 21, 2026.`,
  `S. Altman, “<a href="https://openai.com/index/sam-altman-un-security-council-remarks/">Sam Altman’s remarks at the United Nations Security Council</a>,” OpenAI, Sep. 23, 2026.`,
  `Associated Press, “<a href="https://apnews.com/article/3d10f19c663c16ac63dac554bcf4830f">OpenAI’s Altman warns AI has reached a turning point, urges stronger federal oversight</a>,” Dec. 24, 2026.`,
  `M. Sullivan, “<a href="https://www.fastcompany.com/91609703/the-big-ai-labs-safety-push-could-come-with-a-competitive-advantage">The big AI labs’ safety push could come with a competitive advantage</a>,” Fast Company, Sep. 20, 2026.`,
  `OpenAI, “<a href="https://openai.com/index/ai-policy-window/">The AI policy window is open. We need to act</a>,” Sep. 9, 2026.`,
  `60 Minutes, “<a href="https://www.youtube.com/watch?v=YX44XDt0gXI&amp;t=330s">Extended Interview: Democratic Michigan Senate Candidate Abdul El-Sayed</a>,” Nov. 2, 2026, 5:30–7:20.`,
  `Anthropic, “<a href="https://www.anthropic.com/threat-intelligence-report-september-2026">Detecting and countering misuse of AI: September 2026</a>,” Sep. 2026.`,
  `Arena, “<a href="https://arena.ai/leaderboard/chat">Chat Arena Leaderboard</a>,” voting and scoring methodology.`,
  `Stanford Institute for Human-Centered AI, “<a href="https://hai.stanford.edu/ai-index/2026-ai-index-report">The 2026 AI Index Report</a>,” 2026. <a href="https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_2_technical.pdf#page=10">Figure 2.1.3, p. 77</a> · <a href="https://drive.google.com/uc?export=download&amp;id=1D6YkyyL-V1x96tlWNjYU-XP-o08aDDw3">Monthly Arena scores (CSV)</a>.`,
  `D. Amodei, “<a href="https://darioamodei.com/post/we-must-pace-the-frontier">We Must Pace the Frontier</a>,” Sep. 2026.`,
  `Palo Alto Networks Unit 42, “<a href="https://unit42.paloaltonetworks.com/cairn-framework-ai-autonomous-attacks/">Attackers Use Autonomous AI to Target Semiconductor, Defense and Civil Society Sectors</a>,” Nov. 12, 2026.`,
  `Federal Bureau of Investigation, “<a href="https://www.ic3.gov/CSA/2026/261113.pdf">Threat Overview of ARTEX Autonomous Penetration Testing Framework</a>,” FLASH-20261113-001, Nov. 13, 2026.`,
  `CrowdStrike, “<a href="https://www.crowdstrike.com/en-us/blog/vapor-panda-uses-artex-to-scale-global-campaign/">VAPOR PANDA Uses AI-Driven ARTEX to Scale a Global Espionage Campaign</a>,” Oct. 29, 2026.`,
  `Federal Bureau of Investigation, “<a href="https://www.ic3.gov/PSA/2026/PSA261205">Cyber Actors Use Super Intelligence to Automate Attacks Against US Government and Private Sector</a>,” I-120526-PSA, Dec. 5, 2026.`,
  `YAC News Desk, “<a href="https://www.yacnews.com/artex-copies-circulate-after-withdrawal-fbi-alert/">ARTEX copies stay in circulation after author withdrew AI hacking tool, FBI alert says</a>,” YAC News, Nov. 29, 2026.`,
  `UK AI Security Institute, “<a href="https://www.aisi.gov.uk/blog/managing-risks-from-increasingly-capable-open-weight-ai-systems">Managing risks from increasingly capable open-weight AI systems</a>,” Aug. 29, 2025.`,
  `A. Karpathy, <a href="https://x.com/karpathy/status/2109361546505966046">post on the widening gap in frontier AI access</a>, X, Oct. 11, 2026. <a href="https://threadnavigator.com/thread/2109361546505966046/">Full text via Thread Navigator</a>.`,
  `Association for Computing Machinery, “<a href="https://www.acm.org/binaries/content/assets/about/acm-code-of-ethics-booklet.pdf">ACM Code of Ethics and Professional Conduct</a>,” secs. 1.2 and 1.6, Jun. 22, 2018.`,
  `California State Legislature, “<a href="https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB53">Transparency in Frontier Artificial Intelligence Act</a>,” Cal. Bus. &amp; Prof. Code §§ 22757.11(d), 22757.13(c), 2025.`,
  `Pew Research Center, “<a href="https://www.pewresearch.org/wp-content/uploads/sites/20/2025/04/pi_2025.04.03_us-public-and-ai-experts_report.pdf">How the U.S. Public and AI Experts View Artificial Intelligence</a>,” Apr. 3, 2025, p. 16.`,
  `Pew Research Center, “<a href="https://www.pewresearch.org/internet/2026/12/09/americans-views-of-ai-turned-more-negative-in-2026/">Americans’ Views of AI Turned More Negative in 2026</a>,” Dec. 9, 2026.`,
  `B. LaScolea, “<a href="https://research.etr.ai/etr-data-drop/the-referee-premium">The Referee Premium</a>,” Enterprise Technology Research, Sep. 21, 2026.`,
  `D. Amodei, “<a href="https://darioamodei.com/post/we-must-pace-the-frontier-part-2">We Must Pace the Frontier, Part 2</a>,” Nov. 2026.`,
  `Office of Sen. Bernie Sanders, “<a href="https://www.sanders.senate.gov/press-releases/news-sanders-casar-introduce-legislation-to-create-new-federal-agency-to-ban-artificial-superintelligence-pause-advanced-ai-development/">Sanders, Casar Introduce Legislation to Create New Federal Agency to Ban Artificial Superintelligence, Pause Advanced AI Development</a>,” Sep. 23, 2026.`,
  `U.S. Congress, “<a href="https://www.govinfo.gov/content/pkg/BILLS-119s5493is/pdf/BILLS-119s5493is.pdf#page=5">Ban Artificial Superintelligence Act of 2026</a>,” S. 5493, 119th Cong., §§ 3, 8–9, Sep. 23, 2026.`,
  `The White House, “<a href="https://www.whitehouse.gov/wp-content/uploads/2025/07/Americas-AI-Action-Plan.pdf">America’s AI Action Plan</a>,” Jul. 2025.`,
  `C. Nelson, “<a href="https://x.com/ReOpenChris/status/2117642415687270466">Gov. Ron DeSantis comments on the U.S.-China AI race, X post</a>,” Nov. 3, 2026. See also B. Burns, “<a href="https://www.tampafp.com/are-we-in-a-race-with-china-or-are-we-not-desantis-challenges-washington-on-ai-chip-sales/">‘Are We In A Race With China, Or Are We Not?’ Florida Gov. DeSantis Challenges Washington On AI Chip Sales</a>,” Tampa Free Press, Dec. 20, 2026.`,
  `OpenAI, “<a href="https://openai.com/safety-alignment/misalignment-reports/an-agent-used-dns-to-reach-an-external-chatbot/">An agent used DNS to reach an external chatbot</a>,” Sep. 25, 2026.`,
  `OpenAI, “<a href="https://openai.com/index/how-we-detect-frontier-model-misalignment/">How we detect frontier model misalignment</a>,” Oct. 29, 2026.`,
  `Model Evaluation and Threat Research (METR), “<a href="https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/">Independent Assessment of AI R&amp;D Acceleration at Anthropic in October 2026</a>,” Nov. 5, 2026.`,
  `OpenAI, “<a href="https://deploymentsafety.openai.com/gpt-6-3-astra/safety-overview">GPT-6.3 Astra System Card</a>,” sec. 1.2, Dec. 11, 2026.`,
  `Anthropic, “<a href="https://www.anthropic.com/research/ai-changing-ai-research">How AI is changing AI research</a>,” Dec. 21, 2026.`,
  `Anthropic, “<a href="https://www.anthropic.com/news/expanding-safeguards-ai-research">Expanding our safeguards on AI research</a>,” Dec. 18, 2026.`,
  `Anthropic, “<a href="https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6">Introducing Claude Opus 5.6 and Claude Sonnet 5.6</a>,” Dec. 21, 2026. See also <a href="https://www.anthropic.com/document/claude-opus-5-6-sonnet-5-6-system-card#page=15">Claude Opus 5.6 and Claude Sonnet 5.6 System Card</a>, pp. 2, 15.`,
  `Anthropic, “<a href="https://www.anthropic.com/news/piloting-a-speed-limit">Piloting a speed limit on AI self-improvement</a>,” Dec. 21, 2026.`,
  `D. Lawder, S. Holland, and N. Randewich, “<a href="https://bdnews24.com/world/americas/pankxnbosh">Democrats' election win spooks AI investors, hammering stocks</a>,” Reuters, Nov. 5, 2026. Republished by bdnews24.com, Nov. 6, 2026.`,
  `OpenAI, “<a href="https://openai.com/index/setting-new-standard-responsible-ai-infrastructure/">Setting a new standard for responsible AI infrastructure</a>,” Nov. 5, 2026.`,
  `The White House, “<a href="https://www.whitehouse.gov/presidential-actions/2026/06/promoting-advanced-artificial-intelligence-innovation-and-security/">Promoting Advanced Artificial Intelligence Innovation and Security</a>,” sec. 3, Jun. 2, 2026.`,
  `METR, “<a href="https://metr.org/blog/2026-12-22-anthropic-control-assessment/">Independent Assessment of Anthropic’s Agent Control and Monitoring Systems</a>,” Dec. 22, 2026.`,
  `OpenAI, “<a href="https://openai.com/index/hugging-face-incident-and-the-road-ahead/">The Hugging Face incident and the road ahead</a>,” Aug. 26, 2026.`,
  `R. Greenblatt, A. Cotra, and H. Wijk, “<a href="https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/">Brief independent investigation of agents’ behavior, reasoning and collaboration in the OpenAI / Hugging Face hacking incident</a>,” METR, Aug. 26, 2026.`,
  `OpenAI, “<a href="https://help.openai.com/en/articles/20001258-openai-daybreak-trusted-access-for-cyber-overview">OpenAI Daybreak - Trusted Access for Cyber overview</a>.”`,
  `Office of Rep. Lori Trahan, “<a href="https://trahan.house.gov/news/documentsingle.aspx?DocumentID=3886">Trahan Releases FRONTIER 2.0 Discussion Draft</a>,” Dec. 16, 2026. <a href="https://trahan.house.gov/uploadedfiles/frontier_2.0.pdf#page=40">FRONTIER Act 2.0 discussion draft</a>, §§ 8, 11, 15.`,
];

// Each citation gets a return link, even when several passages cite one source
const mentions = references.map(() => []);
const prose = text.replace(/ \[(\d+)\]/g, (_, number) => {
  const links = mentions[number - 1];
  if (!links) throw new Error(`Missing source ${number}`);
  const id = `cite-${number}-${links.length + 1}`;
  links.push(id);
  return `&nbsp;<a role="doc-noteref" id="${id}" href="#ref-${number}" aria-label="Reference ${number}">[${number}]</a>`;
});

const bibliography = references.map((entry, index) => {
  const number = index + 1;
  const ids = mentions[index];
  const returns = ids.map((id, i) => {
    const label = ids.length > 1 ? ` ${i + 1}` : '';
    return `<a role="doc-backlink" href="#${id}" aria-label="Back to citation ${number}${label ? ' in passage' + label : ''}">↩${label}</a>`;
  });
  return `<li id="ref-${number}">${entry} ${returns.join(' ')}</li>`;
});

// Keep the outline in reading order, with the opening summary linked from the topic
const sections = [];
for (const [, level, id, title] of text.matchAll(/<h([23]) id="([^"]+)">([^<]+)<\/h\1>/g)) {
  const link = `<a href="#${id}">${title}</a>`;
  if (level === '2') sections.push({ link, children: [] });
  else sections.at(-1)?.children.push(`<li>${link}</li>`);
}
const contents = `<details class="article-contents">
  <summary>Contents</summary>
  <nav aria-label="In this article">
    <ul>
      <li><a href="#introduction">Summary</a></li>
      ${sections.map(({ link, children }) => {
        const nested = children.length ? `<ul>${children.join('')}</ul>` : '';
        return `<li>${link}${nested}</li>`;
      }).join('\n      ')}
      <li><a href="#references">References</a></li>
    </ul>
  </nav>
</details>`;

const words = text.replace(/<[^>]+>|\[\d+\]/g, '').trim().split(/\s+/).length;

export default {
  deck: 'AI Evolution at a Crossroads.',
  description: 'How quickly should AI development move, and who sets the pace?',
  readingMinutes: Math.ceil(words / 220),
  body: `${contents}
${prose}
<h2 id="references">References</h2>
<ol class="article-references">
  ${bibliography.join('\n  ')}
</ol>`,
};
