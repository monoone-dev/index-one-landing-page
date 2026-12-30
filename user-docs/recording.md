---
title: Record a meeting
description: Start, control and finish a recording on your Mac or on the web, choose its sound and destination, process it later, and recover one that stopped.
keywords: recording, record a meeting, microphone, system audio, live captions, floating bar, process later, queue, recover, speakers, time limit
---

Record a call or a conversation in the room, and IndexOne turns it into a transcript and a note. This page covers starting, what you can do during the meeting, and what happens after it.

## Start a recording

1. Choose **Record a meeting** in the sidebar.
2. Check the line under the title. It shows the microphone, whether other participants are recorded, and where the meeting will be saved. Select it to change any of these.
3. Tell everyone that you are recording. Then tick **Participants know about the recording and who will have access.**
4. Choose **Start recording**.

On this screen you tick the box for every recording. The floating bar, the menu bar and `⌘R` on other pages start without it, so tell people before you use them. The first time you record, IndexOne also asks you to confirm that you will let people know.

![The Record a meeting screen with the confirmation box, the Start recording button and the More section](shot:record-setup "Check the sound and the destination before you start")

## Set up this recording

Choose **More** on the Record screen to change:

- **Sound:** the microphone, and **System audio** or **Off** for the other participants.
- **Saving:** the place and folder. Choose **Change** to pick another one.
- **Processing:** who writes the note. The choice belongs to the place where you save. See [Choose your AI](/docs/ai-models/).
- **Meeting name:** optional.
- **Ivy notes:** the language of the note. See [Languages](/docs/languages/).

To record the picture too, add the [Screen recording](/docs/screen-recording/) plugin.

### Record the other participants

IndexOne records your microphone as **Me** and the sound of your Mac as **Others**. The second one needs the **Screen & System Audio Recording** permission in macOS. If it is missing, choose **Allow access in macOS** on the Record screen.

Wear headphones. Without them, your microphone picks up the other voices as well.

## During the meeting

A red bar at the top shows the time, **Microphone** to mute yourself, and **Finish**. It stays there when you open other pages. **Return to recording** takes you back.

On the recording page you can:

- write in **My notes**,
- choose **Add bookmark** to put the current time in your notes,
- choose **Ask Ivy** to ask about the meeting so far,
- read **Live captions**. For the full text, choose **⋯** › **Show all captions**.

![The recording page with the red recording bar at the top, live captions and a field for your own notes](shot:record-ivy "Write notes and ask Ivy while you record")

There is no pause on the Mac. Mute the microphone or finish the recording. Muting does not stop the sound of the other participants.

Captions, notes and Ask Ivy on this page are not available when the recording is processed on IndexOne servers. You get the transcript after the meeting.

## Use the floating bar

Press `⌘⇧R` in any app to show or hide a small recorder bar that stays on top of your call. It has the timer, the microphone and **Finish**. The IndexOne icon in the menu bar can also start and stop a recording.

## Finish

Choose **Finish**. IndexOne saves the recording, writes the transcript and then the note. Choose **Open saved meeting** to go to it. Unless you picked a folder, a meeting recorded on this Mac is under Inbox › Meetings. See [Meetings](/docs/meetings/).

### Process it later

If you want to do the processing at another time, choose **⋯** › **Process later** instead of **Finish**. In the floating bar, open the arrow next to **Finish** and choose **Finish · process later**.

The recording waits on your Mac. To process it, open **Activity**, then **Open processing queue**. Select the recordings and choose **Run**. **Remove from queue** keeps the recording in Meetings.

This option is not available for recordings processed on IndexOne servers.

## Time limits on the Mac

| Where it is saved or processed | Longest recording |
| --- | --- |
| On this Mac | 4 hours |
| Processed on IndexOne servers | 2 hours |
| An organization | 2 hours |

IndexOne warns you 10 minutes before the limit. Then it stops and creates the note. Low storage in your account can shorten the time.

## Change the defaults

Go to Settings › Sound and speakers.

- **Check** tests the microphone and system audio.
- **Speech language** and **Model on this Mac** control the transcript.
- **Tell voices apart in a recording** separates the other speakers. It is on by default.
- **Remember voices across meetings** is experimental and off by default. It keeps voice fingerprints of other people on your Mac. **Forget all voices** removes them.
- **Start when speech is heard** starts a recording when you say "start recording". It is off by default and listens on your Mac.
- **Keep a high-quality copy** saves better sound and roughly doubles the audio size.

## Record in the browser

IndexOne on the web can record too, and there you can pause and resume. To include your computer's sound, use Chrome or Edge. Long recordings are split into parts every 2 hours.

## If something goes wrong

- **"Microphone access is blocked":** choose **Allow access in macOS**.
- **"The microphone isn't connected":** choose **Choose another**.
- **Storage is full:** free up space, or save this recording on your Mac.
- **The app closed while recording:** open **Activity** and find **Recordings to recover**. Choose **Recover…**, or **Save WAV** to keep only the sound.
