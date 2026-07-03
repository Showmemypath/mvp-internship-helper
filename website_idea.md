# Project Idea: [AI powered Internships and job helper]

Use this template to structure your website idea. Fill in each section with your thoughts, features, and goals. Once you're done, we can use this as a foundation to design the architecture, write code, and generate visual diagrams/mockups.

---

## 1. Overview & High-Level Goal
*What is the core concept of the website? What problem does it solve, and what is the main objective?*
The core concept of this of this website is to speed up the internship looking and applying process for anyone, This is inspired by the problems I faced in experience in looking for internships. So before it solves everyone else's problem It should solve my problem.

There are two pain points for me in this internship process :
1. Getting the ats tailored resume made fast enough : We know that there is an ats screening in every job, where there are hundreds or more applicants . So company use ats software to screenout students. So the first step is to pass the ats screening.

from my experience here is how I do it 
- I first find the internship that I think I should apply on , currently I am only applying on internshalla So I
- copy the job link and paste the job link along with my resume in an ai tool such as claude and ask it to tailor this resume to pass this job ats screening 
- then i look at the resume ( cause claude has live rendering ) and suggest edits 
- After I like the resume I download it, rename it and apply with that on the internship portal

The pain points
- I have to manually do this for many internships because as a fresher with no experience I have to apply with volume consistently, takes a lot of my time and mental capacity looking through the resume and making edits
- I have to download every resume which clutters my downloads folder, I don't treat my downloads folder like a trash can there are important things here
- this ai tailored resume is most likely useless to me after I use it to apply on that internship

2. Finding the right internships 
- Its hard to find internships, I was looking through internshalla and I have to scroll a lot to find the internships even with the filters on . This takes a lot of time and prevents me from applying in volume consistently and efficiently
- In internshalla, I feel like there aren't even that many internships that fit what I am looking for and I can only know like finite internship websites at once, its a lot of work

> **Write here:**
A web application that specifically solves this problem, using various ai model api's or even a local llm api that is running on my system ( ollama mistral ) to make the process faster, more efficient and more effective


## 2. Target Audience & Value Proposition
Primary users are me and anyone who is looking for internships because I don't know anyone who has made such a tool atleast I didn't find any plus its a pain to look for tools anyway

* **Value Proposition:** Saves a lot of time by automating the internship search and bringing the ai tailoring resume thing to one place free of cost if you using local llm



## 3. User Flow & Journey (The "How")
*Describe the step-by-step experience of a user visiting the website for the first time.* for now I will only make it for internshalla, later scale it to add other websites too

1. **Discovery:** User lands on the homepage idk what they see, maybe a section of the app which says something like upload a resume to get started
2. After uploading , there is a view recommendations and view profile option , the view reccomendation opton has dark and brigh colour combo to make the user think to click on it
3. In the reccomendatation page , it does the basic, shows the basic reccomendations based on resume, this is just the basic place holder, we can either add this or not add this because this is going to cost us a api call
4. There is another pain point I saw which I saw when I used a ai resume project, it was pulling in projects that I couldn't apply to or might not want to apply to , for example it pulled in a internship which required doctrate but I didn't have that.

To deal with this I have this feature idea
- We have to give our preferences in lets say natural language or in a json file format to a ai , and via some prompt it will convert everything I had listed in my preferences ( location, skills, if I wanted remote , on site, hybrid, salary range, experience range, etc ) to a json file
- Or if I don't know my preference I can pass in 3 internship description or their link and the ai decides whats common in them and creates a json file and shows it to me and I can edit it . 
- Now this json file, the things in it are not in random order, the things in this have priority order for example in top we have work from home then salary range, and at last we have lets say free lunch. This order this is important for a feature that I will implement
- Now the json file is used to compared against the internship descriptions and given a likability score based on how many things from the json file it matches .
- There is also a likability slider, which I can use to filter based on a certain percentage and then using that range it filters out the internships based on how they match up with the things in my json list. It might need multiple api calls if i want to see 30 internships then who knows how many of them are gonna be filtered out
- now the likability slider is not randomly filtering out the internships , what I am saying is that if I have a min likability score of 50% , then that means that that internship description matches 50% of the things in my json file , but now the thing is what if work from home is not in some internship and it is a must have , any thing from the internship description can contribute to the likability score, so when I increase the likablity score I don't want random items from my json file to be excluded, this is where the order of the json file items comes in play , as we decrease the likability score the items from the bottom get remove so that the top items which have higher priority and are included . maybe percentage might not be the best option all the time so we can have a slider whose range = no of items in the preferece . so that we can remove integer no of items at a time . 
- changing the sllider should or there should be a option to automatically apply the filter whenever things are changed liek 2-3 seconds after the filter doesn't change or we have to manually apply the filter using a button.
- There could be an option to drop random items from the preferences.json as well , just for experimentation maybe . I think this should solve the problem of finding the internships that I might be interested in . This is different from the ats score tho

- next , lets say that all the job postings are now in page and every internship posting is something I might want to apply in. Next is the ats score. Now how is ats score calculated? I looked it up online and it said something like this
+ keyword match with the job description 49-60%
+ skills match 20-30%
+ work experience relevance 10-20%
+ education/certifications 5-15%
+ resume formatting & readability 5-10%

this was just an example , but yea Ig there should be a ats settings somewhere idk where but somewhere, uhh where we can change the percentage value of these various parameters, lets not change the no of parameters for now 
 
- Now the recommended jobs section would probably look something like multiple cards and each card is a internship , as for what would it have I don't know I haven't put much thought into this but it should have some basic details and ats score percentage, my friend did make this so umm i guess I will provide you with the image for this ,card but it contains name of role , company, ats score percentage with a circle fill bar idk how to explain this and isnide that circle is a percentage and the colour of the circle and percentage represent the number like full green means that its positive , high match

- That is just the card, what I have thought about is what happens when I click on the card, It shows a detailed and visually easy to grasp view of the ats score contribution. for example
+ the circle fill bar has different colors which represent different categories that make up the ats score 
+ below it , for keyword match with the job descripton it can show , how much percentage it is contributing and how is it contribution , for example the keywords from the job description and how much of the keywords you have , maybe the exact keywords are hidden on a dropdown arrow , the thing is we don't want the user that is me to read much , the visual representation should be such that it is easy to understand and like I can grasp it fully in 5 seconds
+ skills matches category , you can show the percentage it contributes and the the skills in the job description with green skills idk in some green rectangle maybe as the skills I have and lets say the skills I don't have in grey or some other matching colour 
+ for work experience relevance, Im not sure what to match for this but I think its the roles and responsiblity section of the job description which we match against and maybe an ai description or something non ai we can extract and say your work experiences matches these roles and responsiblities , but that would be too much to read so you could say we match 5/9 out of the roles and responsibilities assuming that roles and responsibilities is the correct thing to match against and yes ofc show percentage contribution. 
+ Again for education/certifications : you can idk check what education is asked and show if i have the qualifiations . show percentage contribution . there could be a text or something visual which tells us how much of edcuations and certifications match , Like i don't want to be looking at the text all the time
+ and at last there is a resume formatting and readability section, now this is something that I am not sure what to include in it . but again we show the percentage contribution . and i guess an ai analysis which talks about idk how readable it is or how is it
+ then at last there is a parchart with all the categories in it and this bard chart is for the percentage that we didn't get , like yk every category is given a percentage and it adds up to 100% so I was thinking that show the percentage from each category that we didn't get . And also a note below telling us something like you ats score is good , lacking / not use discouraging words maybe like bad . this is simply here to tell us that what ats score is like considered good or bad , maybe we have already decided that ats score above 80% is excellent , 60-80% is good , 50-60 is average and below 50 is lacking

but yea this just tells your ats score , it doesn't mean that how well you fare against the other cadidates so yea even if you pass the ats screen you could still get screened out if the no of applications moving ahead are limited , ig put this note somehwere?

- now after this ats analysis, ofc the apply button is there which takes us to the webiste to apply but there is also a button for get ai tailored resume.

what this does is open another section of the web app where the, internship description is pulled if not already pulled and stored and the resume/ you resume in latex is sent to the ai api 
- the ai api that I am using might not have pdf parsing skills so we might need to use some tool to parse it or we can provide the text ourselves . what I am looking for is sending the latex code as the resume to the ai api because I want to reproduce that same template 
- the ai based on the prompt returns the tailored latex code for the resume and umm there should something that checks that the latex code is correct or not and then this latex should be rendered as a pdf file , idk what free options we have for rendering , if its not rendering then we will just have to create a pdf file and show it and after every edit previous file should be deleted i guess but the previous edits are definetely stored
- this section is like how claude looks , left side is a rag chat input area and the right side is a pdf viewer .
- so when I come to this page, the things that are supposed to be passed to the ai are passed on the left side chat app.
- and we can ask the ai to edit specific sections of the code, for example "change the education section to only include my masters degree" and the ai should make the edit in the code and also update the pdf viewer 
- but the thing is if we send the whole code everytime for editing , it might be too much for the ai to process , so we could ask it to edit specific sections of the code and it gives only the latex code output of that section and that code is passed via lets say an ai or maybe script or something else to the correct lines of the source code and renders the pdf
- lets say that the pdf is done , I have an option to downlaod it as a pdf and it also comes with a default name which I haven't decided yet and this download should happen in some specific folder, and that folder should have options to when to auto clean it . because after I have used that pdf I would not need it again . so yea not immediately delete it mabye store only the recent 10 pdfs and delete the rest . 

- the web app also keeps track of the applications I have applied to and does it efficiently . so that my app doesn't take too much ram and I don't get to see the internships that I have applied to already . how to do this ? I am thinking of somehow using an existing or creating a new identifier using that internship informatin to create a key for that internship which will be stored in some data base, downloading an pdf should automatically add that internship details to the the data base and ofc in order of which i added to the database, I mean that the recently applied / added items should appear on top . 
- I there should also be an option in the card and inside the card to flag that internship as applied , that would add it to the database and ofc I have full access to edit this database


## 5. UI & Layout Concept
*What pages or main views does this website need?*
idk you decide

## 6. Visual & Design Aesthetics
*What should the site look and feel like?*
idk

