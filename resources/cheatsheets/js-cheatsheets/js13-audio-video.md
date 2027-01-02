# HTML Audio and Video Cheatsheet

## 1. Introduction

HTML provides built-in elements for adding audio and video to web pages without needing external plugins.

The two main elements are:

- `<audio>` — embeds sound or music.
- `<video>` — embeds video content.

Both elements support controls that allow users to play, pause, adjust volume, and interact with media.

---

## 2. The Audio Element

The `<audio>` element allows you to add audio files to a webpage.

### Basic syntax

```html
<audio src="music.mp3" controls></audio>
```

- `audio` creates the audio player.
- `src` specifies the location of the audio file.
- `controls` displays the browser's audio controls.

### Using the source element

You can also use `<source>` inside the audio element.

```html
<audio controls>
  <source src="music.mp3" type="audio/mpeg">
</audio>
```

This allows you to provide multiple audio formats for browser compatibility.

### Multiple audio sources

```html
<audio controls>
  <source src="music.mp3" type="audio/mpeg">
  <source src="music.ogg" type="audio/ogg">

  Your browser does not support the audio element.
</audio>
```

The browser tries the sources in order and uses the first format it can play.

---

## 3. The Video Element

The `<video>` element allows you to embed video files into a webpage.

### Basic syntax

```html
<video src="movie.mp4" controls></video>
```

### Using the source element

```html
<video controls>
  <source src="movie.mp4" type="video/mp4">
</video>
```

### Multiple video sources

```html
<video controls>
  <source src="movie.mp4" type="video/mp4">
  <source src="movie.webm" type="video/webm">

  Your browser does not support the video element.
</video>
```

The browser chooses the first source it supports.

---

## 4. Common Audio and Video Attributes

Both `<audio>` and `<video>` support several important attributes.

| Attribute | Purpose |
|---|---|
| `src` | Specifies the media file location. |
| `controls` | Displays built-in playback controls. |
| `autoplay` | Starts playing automatically when allowed. |
| `loop` | Repeats the media when it finishes. |
| `muted` | Starts the media without sound. |
| `preload` | Gives the browser a hint about how much media to load. |

### `controls`

Displays the browser's built-in controls.

```html
<audio src="music.mp3" controls></audio>
```

### `autoplay`

Attempts to play the media automatically.

```html
<video src="movie.mp4" autoplay></video>
```

Autoplay with sound is commonly blocked by browsers. Muted autoplay is more likely to be allowed.

### `loop`

Repeats the media after it finishes.

```html
<audio src="music.mp3" controls loop></audio>
```

### `muted`

Starts the media muted.

```html
<video src="movie.mp4" controls muted></video>
```

### `preload`

Tells the browser how much media it should load before playback.

Three common values:

| Value | Meaning |
|---|---|
| `none` | Do not preload the media. |
| `metadata` | Load information such as duration and dimensions. |
| `auto` | The browser may preload the media when appropriate. |

Example:

```html
<video src="movie.mp4" controls preload="metadata"></video>
```

**Important:** `preload` is only a hint. The browser may not follow it exactly, and it is generally overridden by `autoplay`.

---

## 5. Important Video Attributes

The `<video>` element has some additional attributes.

### `width` and `height`

Specify the dimensions of the video player.

```html
<video src="movie.mp4" controls width="640" height="360"></video>
```

### `poster`

Displays an image before the video starts playing.

```html
<video
  src="movie.mp4"
  controls
  poster="thumbnail.jpg"
></video>
```

This is useful for displaying a video thumbnail.

### `playsinline`

Allows video to play inline on supported mobile browsers instead of automatically opening in fullscreen.

```html
<video src="movie.mp4" controls playsinline></video>
```

---

## 6. Supported Audio and Video Formats

Different browsers support different media formats.

### Common audio formats

| Format | MIME type |
|---|---|
| MP3 | `audio/mpeg` |
| WAV | `audio/wav` |
| OGG | `audio/ogg` |
| AAC | `audio/aac` |

### Common video formats

| Format | MIME type |
|---|---|
| MP4 | `video/mp4` |
| WebM | `video/webm` |
| OGG | `video/ogg` |

MP4 with H.264 video and AAC audio is widely supported.

**Remember:** A file extension does not guarantee that every browser can play the media. Actual support also depends on the codecs used inside the file.

---

## 7. The Track Element and Subtitles

The `<track>` element adds text tracks to audio and video, such as subtitles, captions, and descriptions.

It is commonly used inside the `<video>` element.

```html
<video controls>
  <source src="movie.mp4" type="video/mp4">

  <track
    src="subtitles.vtt"
    kind="subtitles"
    srclang="en"
    label="English"
    default
  >
</video>
```

### Track attributes

| Attribute | Purpose |
|---|---|
| `src` | Specifies the text track file. |
| `kind` | Defines the type of text track. |
| `srclang` | Specifies the language. |
| `label` | Provides a readable name for the track. |
| `default` | Makes the track the default selection. |

### Common `kind` values

| Value | Purpose |
|---|---|
| `subtitles` | Translated text for viewers who do not understand the audio. |
| `captions` | Dialogue and relevant sound information for deaf or hard-of-hearing viewers. |
| `descriptions` | Text descriptions of visual content. |
| `chapters` | Helps users navigate different sections of a video. |
| `metadata` | Information intended for scripts rather than normal display. |

### What is a VTT file?

A `.vtt` file is a WebVTT text file containing timed text, such as subtitles.

Example:

```text
WEBVTT

00:00:01.000 --> 00:00:04.000
Welcome to the video.

00:00:05.000 --> 00:00:08.000
Let's learn HTML.
```

The timestamps determine when each subtitle appears.

---

## 8. The JavaScript HTMLMediaElement API

JavaScript allows you to control audio and video elements programmatically.

Both `<audio>` and `<video>` use the `HTMLMediaElement` API.

HTML:

```html
<audio id="my-audio" src="music.mp3"></audio>
```

JavaScript:

```javascript
const audio = document.querySelector("#my-audio");
```

### Important playback methods

| Method | Purpose |
|---|---|
| `play()` | Starts or resumes playback. |
| `pause()` | Pauses playback. |
| `load()` | Resets and reloads the media element. |

Example:

```javascript
audio.play();
audio.pause();
audio.load();
```

**Important:** `play()` returns a Promise. Playback can fail, for example, because of browser autoplay restrictions.

```javascript
audio.play()
  .then(() => {
    console.log("Playback started.");
  })
  .catch((error) => {
    console.log("Playback failed:", error);
  });
```

---

## 9. Important Media Properties

You can use JavaScript to read or change media properties.

| Property | Purpose |
|---|---|
| `currentTime` | Gets or sets the current playback position in seconds. |
| `duration` | Returns the total media duration in seconds. |
| `paused` | Checks whether playback is paused. |
| `ended` | Checks whether playback has finished. |
| `volume` | Gets or sets volume (0 to 1). |
| `muted` | Gets or sets the muted state. |
| `playbackRate` | Gets or sets playback speed. |
| `currentSrc` | Returns the URL of the selected media resource. |
| `readyState` | Indicates how much media data is available. |
| `networkState` | Indicates the current media-loading state. |
| `loop` | Gets or sets whether media repeats. |

### `currentTime`

Gets or changes the playback position.

```javascript
console.log(audio.currentTime);
```

Move playback to 30 seconds:

```javascript
audio.currentTime = 30;
```

### `duration`

Gets the total duration.

```javascript
console.log(audio.duration);
```

The duration may be `NaN` before it becomes available. For some live streams, it may be `Infinity`.

### `paused`

Checks whether the media is paused.

```javascript
if (audio.paused) {
  console.log("Media is paused.");
}
```

### `ended`

Checks whether the media has finished.

```javascript
if (audio.ended) {
  console.log("Playback finished.");
}
```

### `volume`

Controls the volume from `0` to `1`.

```javascript
audio.volume = 0.5;
```

- `0` = silent.
- `0.5` = 50% volume.
- `1` = maximum volume.

### `muted`

Mutes or unmutes the media.

```javascript
audio.muted = true;
```

Unmute:

```javascript
audio.muted = false;
```

### `playbackRate`

Controls playback speed.

```javascript
audio.playbackRate = 2;
```

This plays the media at twice its normal speed.

Other examples:

```javascript
audio.playbackRate = 0.5;
audio.playbackRate = 1;
audio.playbackRate = 1.5;
```

---

## 10. Media Events

Media elements provide events that allow you to respond to changes during playback.

| Event | When it runs |
|---|---|
| `play` | Playback starts or resumes. |
| `pause` | Playback is paused. |
| `ended` | Media finishes playing. |
| `timeupdate` | Playback position changes. |
| `loadedmetadata` | Media metadata becomes available. |
| `loadeddata` | The first frame or current playback data becomes available. |
| `canplay` | Enough data is available to begin playback. |
| `canplaythrough` | The browser estimates that playback can finish without interruption. |
| `volumechange` | Volume or muted state changes. |
| `seeking` | The user or script begins seeking to another position. |
| `seeked` | Seeking has finished. |
| `waiting` | Playback pauses because more data is needed. |
| `error` | A media error occurs. |

### Example: Play event

```javascript
audio.addEventListener("play", function() {
  console.log("Audio started.");
});
```

### Example: Pause event

```javascript
audio.addEventListener("pause", function() {
  console.log("Audio paused.");
});
```

### Example: Ended event

```javascript
audio.addEventListener("ended", function() {
  console.log("Audio finished.");
});
```

### Example: Time update

```javascript
audio.addEventListener("timeupdate", function() {
  console.log(audio.currentTime);
});
```

This is useful for building a custom progress bar.

### Example: Loaded metadata

```javascript
audio.addEventListener("loadedmetadata", function() {
  console.log(audio.duration);
});
```

This is a good place to read the media duration.

---

## 11. Building Custom Audio Controls

You do not have to use the browser's built-in controls. You can create your own using HTML, CSS, and JavaScript.

HTML:

```html
<audio id="my-audio" src="music.mp3"></audio>

<button id="play-button">Play</button>
<button id="pause-button">Pause</button>
```

JavaScript:

```javascript
const audio = document.querySelector("#my-audio");
const playButton = document.querySelector("#play-button");
const pauseButton = document.querySelector("#pause-button");

playButton.addEventListener("click", function() {
  audio.play();
});

pauseButton.addEventListener("click", function() {
  audio.pause();
});
```

This gives you custom play and pause buttons.

---

## 12. Building a Progress Bar

A progress bar can show how much of a media file has played.

HTML:

```html
<audio id="my-audio" src="music.mp3" controls></audio>

<progress id="progress-bar" value="0" max="100"></progress>
```

JavaScript:

```javascript
const audio = document.querySelector("#my-audio");
const progressBar = document.querySelector("#progress-bar");

audio.addEventListener("timeupdate", function() {
  const progress = (audio.currentTime / audio.duration) * 100;

  progressBar.value = progress;
});
```

The calculation:

```javascript
(audio.currentTime / audio.duration) * 100
```

- `currentTime` = how much has played.
- `duration` = total length.
- Multiplying by 100 converts the result into a percentage.

For production code, check that `duration` is finite and greater than zero before calculating.

---

## 13. Accessibility Considerations

Audio and video should be accessible to as many users as possible.

Important practices:

- Provide captions for video content.
- Provide subtitles when appropriate.
- Provide transcripts for audio content.
- Give controls accessible labels.
- Avoid autoplay with sound.
- Make sure custom controls can be used with a keyboard.
- Provide meaningful fallback text when appropriate.

Example:

```html
<video controls>
  <source src="lesson.mp4" type="video/mp4">

  <track
    src="captions.vtt"
    kind="captions"
    srclang="en"
    label="English"
    default
  >

  Your browser does not support HTML video.
</video>
```

---

## 14. Common Mistakes

| Mistake | Correct understanding |
|---|---|
| Forgetting the `controls` attribute. | The built-in controls will not appear. |
| Using `autoplay` and expecting it always to work. | Browsers often block autoplay with sound. |
| Setting volume to `50`. | Volume uses a range from `0` to `1`. |
| Reading `duration` immediately. | Wait for metadata to load. |
| Assuming `play()` always succeeds. | It returns a Promise that may reject. |
| Using `currentTime` before media is ready. | Wait until the media can seek. |
| Forgetting `type` in a source element. | Provide the correct MIME type. |
| Using subtitles without a valid VTT file. | Use properly formatted WebVTT content. |

---

## 15. Quick Reference

### HTML elements

| Element | Purpose |
|---|---|
| `<audio>` | Adds audio. |
| `<video>` | Adds video. |
| `<source>` | Provides media sources. |
| `<track>` | Adds subtitles, captions, and other text tracks. |

### HTML attributes

| Attribute | Purpose |
|---|---|
| `src` | Media location. |
| `controls` | Shows playback controls. |
| `autoplay` | Attempts automatic playback. |
| `loop` | Repeats playback. |
| `muted` | Starts muted. |
| `preload` | Hints how much to preload. |
| `poster` | Video preview image. |
| `width` | Video width. |
| `height` | Video height. |
| `playsinline` | Allows inline video playback on supported browsers. |

### JavaScript methods

| Method | Purpose |
|---|---|
| `play()` | Play media. |
| `pause()` | Pause media. |
| `load()` | Reload media. |

### JavaScript properties

| Property | Purpose |
|---|---|
| `currentTime` | Current playback position. |
| `duration` | Total duration. |
| `paused` | Whether media is paused. |
| `ended` | Whether media has ended. |
| `volume` | Volume level. |
| `muted` | Muted state. |
| `playbackRate` | Playback speed. |
| `currentSrc` | Selected media URL. |
| `readyState` | Available media data. |

### JavaScript events

| Event | Purpose |
|---|---|
| `play` | Playback begins. |
| `pause` | Playback pauses. |
| `ended` | Playback finishes. |
| `timeupdate` | Playback position changes. |
| `loadedmetadata` | Metadata is ready. |
| `canplay` | Playback can begin. |
| `volumechange` | Volume or mute state changes. |
| `error` | Media loading or playback error. |

---

## 16. Final Mental Model

Think of audio and video in three parts:

1. **HTML:** Use `<audio>` and `<video>` to place media on a webpage.
2. **Attributes:** Use `controls`, `autoplay`, `loop`, `muted`, and other attributes to configure playback.
3. **JavaScript:** Use methods, properties, and events to control media and respond to what happens.

**Remember:** HTML provides the media player, attributes configure it, and JavaScript gives you control over its behavior.