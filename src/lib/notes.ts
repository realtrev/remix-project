export class Note {
  public title: string;
  public content: string;
  public id: string;

  private static IDs = 0;

  private static notesList: Record<string, Note> = {

  };

  constructor(title: string = "New Note", content: string = "", id = null) {
    this.title = title;
    this.content = content;
    if (id == null) {
      this.id = Note.IDs.toString();
      Note.IDs++;
    } else {
      this.id = id;
    }

    Note.notesList[this.id] = this;
  }

  static getNote(id: string) {
    return Note.notesList[id];
  }

  static getAllNotes() {
    return Object.values(Note.notesList);
  }
}

new Note(
  "Intro paragraph first draft",
  "Much research has been done on the techniques social media platforms use to maintain user engagement. Over time, these practices have become more common. These “dark patterns”, as described by the California Consumer Privacy Act, are used with the intent of manipulating user autonomy or decision-making. Social media platforms use several dark patterns to keep users engaged, including artificial scarcity, aggressive push notifications, and personalized algorithms. There is also plenty of research on effective methods of discipline in accomplishing self-created tasks and raising productivity. However, these areas have not been sufficiently connected. Some of the methods utilized by social media platforms are also effective at managing focus. Some techniques for managing focus, however, fail to consider the implications of social media apps on attention and task completion. This paper will uncover the various methods of manipulation used by these platforms and analyze their effectiveness as productivity tools."
)

new Note(
  "Essay final draft",
  `Inquiry Based Research Project
Much research has been done on the techniques social media platforms use to maintain user engagement. Research has found that social media platforms are specifically designed to keep users in their apps for as long as possible. Over time, these practices have become more common. These “dark patterns”, as described by the California Consumer Privacy Act, are used with the intent of manipulating user autonomy or decision-making. Social media platforms use several dark patterns to keep users engaged, including artificial scarcity, aggressive push notifications, and personalized algorithms (Darda and Gupta). There is also plenty of research on effective methods of discipline in accomplishing self-created tasks and raising productivity (Milyavskaya et al.; Min et al.). However, there is a lack of research on individual focus in the context of social media. Some of the methods utilized by social media platforms are also effective methods people can redirect and use to improve focus. Some techniques for managing focus, however, fail to consider the implications of social media apps on attention and task completion. The simple presence of social media changes the space of choices available to an individual at any given time. This paper uncovers the various methods of manipulation used by these platforms, and then analyzes their effectiveness as productivity tools given the distracting potential of social media platforms.
Consider the various ways that social media platforms attempt to manage the behaviors of their users. Any of these manipulative behaviors can be called “dark patterns” if they have to do with altering the usual behavior of a user. This is the key that the platforms rely on. Adjusting user behavior to focus attention is highly valuable, particularly through targeted advertising, and therefore these platforms have an interest in building repeated patterns of behavior in users. However, some of these repeated behaviors could be highly effective if redirected toward other activities. For people who struggle with time management, the task is not as simple as planning time to get the work done. To produce an effective result in the era of social media, productivity methods must effectively consider the context of these apps. As an example, imagine a student studying for an exam. Having a phone next to them on their desk or having no phone at all makes a huge difference in the effectiveness of a particular method of focus. So the question becomes: how do social media platforms maintain attention? Could those techniques instead be effective methods for maintaining productivity and limiting social media usage?
To begin with, dark patterns are not being given the credit they deserve in swaying user behavior. These patterns have been increasingly common over the last decade or two, as the internet and data economy have become more influential. They are causing individuals to spend more time on social media than they might otherwise choose to. Social media platforms are able to manipulate user behavior in the way they are designed. Trzaskowski discusses dark patterns in the context of marketing and technology, and identifies Fogg’s methods of how computers can be significantly more effective at manipulation than humans (14). In this sense, I agree that computers are better at controlling human behavior, but it doesn’t explain the extent to which social media can affect users. I’ll get to that in a moment. However, this is important to understand going forward.
Social media platforms over the last decade have significantly altered the way in which we interact with each other. The effects of superficial social media content create a warped picture of the world which can be dangerous, with problems stemming from social media including mental health issues (Darda and Gupta 305-306). Screen time on phones has become a broadening global health concern, and governments have begun instating bans on social media usage or phone usage for teenagers. In Australia, a social media ban for individuals under the age of 16 was started in December 2025. Legislation banning the use of phones in public schools in several U.S. states is already in effect. Together, these examples demonstrate the breadth of this growing problem. However, banning social media is not an effective solution, nor is it practical (Barnes et al.). Research has found that the Australian social media ban has been largely ineffective in solving the problems it was intended to.
Social media is a perfect blend of both computer algorithms and inter-personal communication. It’s harder to spot persuasive techniques when they’re coming from another person. The design of these apps is carefully refined for this exact purpose. Through research of online discussion boards, Darda and Gupta identified some of the most popular manipulative technologies and specific methods of user manipulation. There were essentially three main themes from the analysis: (1) psychological manipulation, (2) negative emotional responses, and (3) long-term erosion of perceived autonomy (Darda and Gupta 305-308). These effects were determined by looking at how real people felt about their usage of social media. These themes provide an excellent context for the discussion of manipulative social media and digital applications in general. They are having measurably adverse effects, and their prevalence has only grown. To put their findings in context, one of the reasons for this shift in the behavior of companies is the broadening attention economy. The results of that can be clearly seen through manipulation of user behavior, and the complete lack of privacy or protection of personal information online. The user is the product, and that is highly intentional.
To specify some of these practices, we will focus on a few particular techniques to redirect. First, manufactured urgency and anxiety, which falls under psychological manipulation in Darda and Gupta’s study; and second, altering perceived autonomy. In order to redirect these behaviors however, we need to understand how they work to the advantage of social media platforms. For an example of the intersection of these two, Instagram uses limited-time stories, likes, and other forms of engagement to generate an artificial “fear of missing out.” Users are tempted to open the app to see what their friends have posted, and once it is opened, they keep the app open because of its design.
Before discussing the ways to redirect these behaviors, it must be noted that dark patterns and manipulative design aren’t the only factors involved in an individual's use of social media platforms. Their own perception of the platform can play a major role in how they interact with it. In fact, there are four general patterns of user behavior that reveal how most users interact with social media: internalized, moderate, external, and amotivated (Bennett et al.). Internalized users tended to have higher autonomous motivation, or personal reasons for using social media, and reported positive emotional experiences, but often spent the most time on social media of the four types. Moderates had weaker personal motivation to use social media but still positive experiences. The external profile was driven by obligation and social pressures, and the amotivated profile was uninterested. These profiles are effective in explaining some of the variation in social media usage of individuals based on their personality. But across profiles, the issue of overuse was apparent, as “[t]he majority of these participants regretted the absence of wider value in” their usage of social media (Bennett et al.). The concern of “wider value” was broad across the people surveyed, and is irrespective of personality.
How can the persuasive effects of social media be mitigated in a way that appeals to the same techniques that have caused overuse in the first place? Consider smartphone push notifications. This method of communication has arisen in such a short period of time–only a few decades–and its effects are not entirely known yet. As discussed earlier, computers have the excellent ability to persuade, if not emotionally, repetitively (Trzaskowski 14). Apps, in particular social media apps, are excellent at annoying us with notifications. Notifications are an effective way of increasing engagement, both to the benefit and harm of users. Min and others found in their research that “fresh start” reminders were effective in helping people complete tasks faster, combining both notifications and reframing of the task or deadline as a sort of “new beginning”. Limiting notifications from social media and creating reminders for tasks appears to be one of the most effective ways to limit social media usage and raise productivity. This strategy requires consistent application, however, in order to break the habit of checking notifications that many people now find themselves with.
There remains one critical component of reducing social media usage: an individual’s own motivation to limit their social media usage. Where does that motivation come from, and how can it be reinforced? If someone feels like they are required or forced to do something, they are less likely to accomplish that task. Reframing it as “want-to” motivation often leads to a much more successful outcome. Milyavskaya and others researched the effect of want-to and have-to motivation on task completion and found the studies “suggest[ed] that want-to motivation can be protective against the influence of temptations, thereby boosting self-regulation” (689). This is vital in regulating the most important aspect of limiting social media usage, which is breaking the existing habits formed by the design of these apps.
Self-regulation, both of social media and of goals, is the ultimate goal when attempting to raise productivity. If banning social media is not effective, more research needs to be done on how to effectively redirect focus when social media platforms are present and available. This requires higher levels of focus that make everyday life more difficult if not addressed. To be most successful, setting consistent reminders for tasks and reframing the reason for doing it are two of the most effective ways to complete the task and complete it quickly. Social media platforms use a variety of techniques to maintain attention, including social pressure, habit creation, and intentionally persuasive application design. There are several techniques that social media platforms do use to maintain attention, which when redirected are effective methods to raise productivity. However, as regulations on social media change and time passes, our relationship with social media will change. More attention should be brought to the relationship between social media and its impact on other aspects of life.`
)

new Note(
  "Sources",
  ""
)
new Note(
  "Homework routine",
  "1. put phone on do not disturb\n2. set alarm for 1 hour\n3. homework done"
)

new Note(
  "Citations",
  `Instagram app icon - retrieved from the Google Play Store
YouTube app icon - retrieved from the Google Play Store
Notes app icon - retrieved from the Google Play Store
Google Docs app icon - retrieved from the Google Play Store
Google Slides app icon - retrieved from the Google Play Store
Apple Music app icon - retrieved from the Google Play Store
Giggles app icon - retrieved from the Google Play Store
Google Chrome app icon - retrieved from the Google Play Store
John app icon - retrieved from https://wallpapers.com/john-pork
Fruit Ninja app icon - retrieved from the Google Play Store
Google Maps app icon - retrieved from the Google Play Store
Settings app icon - retrieved from the Apple website
Gmail app icon - retrieved from the Google Play Store
Spotify app icon - retrieved from the Google Play Store
Firefox app icon - retrieved from the Google Play Store
Google Tasks app icon - retrieved from the Google Play Store
TikTok app icon - retrieved from the Google Play Store
Camera app icon - designed by Apple
Wallpapers - from wallpapercave.com
Desk image - wooden floor stock image

The design of the phone is a parody of an Apple iPhone. I take no credit for the inspiration for my design. None of the app icon I used were designed by me but were used for the purposes of satire in this project
`
)
