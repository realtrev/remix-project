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
  "A note about my research",
  "First draft. Much research has been done on the techniques social media platforms use to maintain user engagement. Research has found that social media platforms are specifically designed to keep users in their apps for as long as possible. Over time, these practices have become more common. These “dark patterns”, as described by the California Consumer Privacy Act, are used with the intent of manipulating user autonomy or decision-making. Social media platforms use several dark patterns to keep users engaged, including artificial scarcity, aggressive push notifications, and personalized algorithms (Darda and Gupta). There is also plenty of research on effective methods of discipline in accomplishing self-created tasks and raising productivity (Milyavskaya et al.; Min et al.). However, there is a lack of research on individual focus in the context of social media. Some of the methods utilized by social media platforms are also effective methods people can redirect and use to improve focus. Some techniques for managing focus, however, fail to consider the implications of social media apps on attention and task completion. The simple presence of social media changes the space of choices available to an individual at any given time. This paper uncovers the various methods of manipulation used by these platforms, and then analyzes their effectiveness as productivity tools given the distracting potential of social media platforms."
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
Camera app icon - designed by Apple
Wallpapers - from wallpapercave.com
The design of the phone is a parody of an iPhone. I take no credit for the inspiration for my design
`
)
