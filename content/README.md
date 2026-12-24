# How to edit the questions

Every unit has one text file with everything the games use, such as [us-history/unit-6.txt](us-history/unit-6.txt). You can change it right here on GitHub.

1. Open the unit's file and choose the pencil button. The [teacher page](https://adamhamlin20-netizen.github.io/Entry-Tickets/teacher.html#edit) has links that open each file ready to edit.
2. Make your change.
3. Choose **Commit changes**, then **Commit changes** again.
4. A few minutes later, open the [check page](https://adamhamlin20-netizen.github.io/Entry-Tickets/check.html). It lists any mistakes and the line each one is on.

You can't break a game. If a part has a mistake in it, students just don't get that part until it's fixed. And GitHub keeps every old version, so anything can be undone.

To move a class to its next unit, change its number in [current-units.txt](current-units.txt).

## A question

```
topic: 6.6
question: What is a trust?
right: A group of companies run by one board to limit competition
wrong: A bank that lends only to farmers
wrong: A law that breaks up large companies
wrong: A union for skilled workers
why: Trusts let a few people control a whole industry.
```

- Write one `right:` and three `wrong:` answers. The games mix up the order.
- `why:` is what students read after they answer.
- `topic:` is the topic number. The numbers are in [courses.js](courses.js) and in the notes in each file.
- **Leave a blank line between parts, and no blank lines inside one.**
- Put a new question anywhere in the file. Next to others on the same topic is easiest to find later.
- Lines that start with `#` are notes to yourself. Students never see them.

Changing or adding questions changes which ones the coming daily tickets use. If you edit a unit in the middle of a school day, students who start later may get different questions than the ones who already finished.

## Everything else in a file

**A term** is used by Switchboard, Crack the Term and Word Trail. It has 4 to 24 letters, and the meaning can't have the term in it.

```
topic: 6.6
term: Monopoly
meaning: One company controls nearly all of an industry
```

**An event** is used by Timeline Express. Don't put the year in the event. For a year BCE, use a minus sign, such as `-500`.

```
topic: 6.2
year: 1869
event: The transcontinental railroad is completed
why: It linked eastern markets to the West.
```

**A sort** is used by Sorting Office. It has 2 or 3 groups and 6 to 10 items. Each `item:` belongs to the `group:` above it.

```
topic: 6.7
sort: Sort each action by who took it
group: Workers
item: Went on strike
why: Stopping work put pressure on owners.
item: Formed a union
why: Workers had more power together.
item: Started a boycott
why: Refusing to buy hurt the company's sales.
group: Owners
item: Locked workers out
why: Closing the doors cut off workers' pay.
item: Hired strikebreakers
why: Replacements kept the factory running.
item: Kept a blacklist
why: Known union members couldn't get hired.
```

**A puzzle** is used by Four Corners. It has four groups of four words, easiest group first, and each word must fit only one group. It can mix topics. If a word has a comma in it, put `;` between the words instead of commas.

```
topics: 6.3, 6.6, 6.7
group: Tools workers used in labor disputes
words: Strike, Union, Boycott, Picket line
why: Workers acted together for better pay and hours.
group: Leaders of big business
words: Carnegie, Rockefeller, Vanderbilt, Morgan
why: They built fortunes in steel, oil, railroads and banking.
```

…and two more groups like those, with no blank lines between them.

**A question about a source** has a quote or a picture on top. `credit:` says where it came from.

```
topic: 6.13
quote: … you shall not crucify mankind upon a cross of gold.
credit: William Jennings Bryan, speech, 1896
question: Which group did this speech appeal to most?
right: …
```

```
topic: 6.1
picture: us-railroad-miles.svg
describe: Column chart titled Miles of railroad in the United States, in thousands of miles. 1860: 31. 1870: 53. 1880: 93. 1890: 167.
credit: Chart made for this site. Data: US Census Bureau.
question: …
right: …
```

**AP sets, charts and people** are used by AP Practice, Skyline and Mystery Portrait. They have more parts, so copy one from the same file and change it. Tips for each are below.

## Tips for good ones

- Write for a phone: questions under about 160 characters, answers under about 80. The check page tells you when something is too long.
- Make the four answers about the same length, so the right one doesn't stand out. Skip "all of the above".
- Write your own. Don't copy questions from AP or NGPF materials, because this site is public.
- Aim for 5 or more questions in each topic, because a link can be narrowed to a few topics.
- The daily ticket leaves out a game until the unit has enough for it: 10 events, 3 puzzles, 3 AP sets, 6 charts or 18 people.

**Sources**
- Use only public domain or openly licensed material. Check quotes word for word, and mark anything you leave out with an ellipsis (…).
- To add a picture, open the [sources](sources) folder, choose **Add file**, then **Upload files**. Keep it under about 250 KB. Then use its file name after `picture:`.
- `describe:` is read aloud, and it's all some students get. Say everything needed to answer without giving the answer away.

**AP sets**
- One source, exactly three questions in reading order, then `write:` with the prompt, two `earns:` lines for what students check in their answer, and an `example:` answer of two or three sentences.
- Use `text:` in place of `quote:` for a situation you wrote yourself. Either can run to 650 characters.

**Charts**
- Give 7 or more bars with amounts that are spread out. The game never puts two together that are nearly the same.
- `number:` is optional. It shows how to write an amount, with `#` for the number, such as `$#` or `#%`.
- `short:` is optional. It's the name that fits under a building, such as TX.
- Leave out `when:` if the amounts don't belong to a year. If they do, change it whenever you change the amounts.
- `think:` is a hint: the idea from the unit that helps students work it out.

**People**
- Give five clues from hardest to easiest. Start each with a verb, leave off the period, and don't use the name, "he" or "she".
- Portraits go in the [portraits](portraits) folder, 320 by 400 pixels, public domain. List where each came from in its [README](portraits/README.md).

## Adding a unit or a class

A new unit needs a block in [courses.js](courses.js) and a file with the matching number, such as `us-history/unit-10.txt`. A new class is the same thing with its own block, folder and line in current-units.txt. [games/README.md](../games/README.md) has the details.
