# NTSC

- NTSC video frame consist of 525 lines;
- 30 frames/second;
- total lines - 15,750;


The period of time during which the electron beam retraces to begin
scanning or tracing the next line is part of a larger time interval
called horizontal blanking.

The period of time that the electron gun
is retracing to the top of the image to begin scanning another frame
is called vertical blanking.

In the NTSC system, active video uses 480 out of the 525 lines contained in one frame. PAL and SECAM use 580 active lines
out of the 625 total lines. Blanking functions as the picture frame
around the active video. It is a necessary component of the TV sig-
nal, even though the electron beam is shut off. Blanking specifica-
tions are an important part of the picture specifications.

The 30-frames-per-second frame rate of video could potentially
allow the flicker of the changing frames to be noticeable. Therefore, the frame rate needed to be increased. The simplest way to do this
was to split the individual frames into two parts, creating 60 half-
frames per second. These half-frames are called fields. Each field
consists of alternate lines of a single frame.

For black and white video images, the original NTSC standards
were as follows:
• 525 lines per frame
• 480 lines per frame of active video
• 30 frames per second
• 15,750 lines per second (line frequency)
• 262 1/2 lines per field
• 2 fields per frame
• 60 fields per second
• Horizontal blanking before each line
• Vertical blanking between successive fields

Synchronizing Generators

The frequency of the color subcarrier


Synchronizing Pulses

The sync generator puts out both horizontal and vertical synchro-
nizing pulses. These synchronizing pulses ensure that all of the
equipment within the system is in time or synchronized. Horizontal
and vertical synchronizing pulses are part of the composite signal,
so they can be easily fed to any piece of equipment that requires a
sync reference signal.

Horizontal synchronizing pulses appear at the beginning of each line
of video. They assure that monitors and receivers are in synchroni-
zation on a line-by-line basis with the information that the camera
is creating. Vertical synchronizing pulses appear during the vertical
interval, which will be discussed later in this chapter. These pulses
assure that the retrace is taking place properly, so that the gun is in
its proper position for painting the beginning of the next field.

The composite sync signal ensures that each piece of equipment is
operating within the system on a line-by-line, field-by-field basis.

Drive Pulses

Horizontal and vertical drive pulses are used for driving the camera
and are never broadcast.

The Transmitted Signal


Bandwidth
When the television system was originally created, a carrier frequency
was assigned for each channel. It was also decided that 6 MHz of
bandwidth or spectrum space would be made available for the
transmission of television signals on the carrier for each particular
station. A signal has an upper and a lower half, referred to as the
upper and lower side bands. The 6 MHz of bandwidth in television
broadcasting uses the upper side band only for transmission. If
both upper and lower side bands were used, they would take up
12MHz of space. The lower side band is not used and is filtered
off before transmission. All the information necessary for the
re-creation of the television signal is contained in the upper side
band.

This limitation of 6 MHz of bandwidth for a television signal is one
of the reasons the field process, or interlaced scanning process, was
developed. To transmit all 525 lines of information at once would
take far more bandwidth than the 6 MHz allocated for each television
station. Consequently it was decided, not only to minimize flicker, but
also for the conservation of spectrum space, to transmit only one field
at a time.

For example, channel 2 was given between 54 and 60MHz as the
6MHz bandwidth spread allowed for transmission. In television, the
visual carrier is placed 1 1/4 MHz above the low end of the allowable
spectrum. Thus channel 2’s assigned carrier is 55.25MHz.

The audio carrier, which is separate from the video, is always
4 1/2 MHz above the assigned carrier frequency for video. For chan-
nel 2, this means the audio carrier is 59.75MHz, allowing 1/4 MHz
of room between the audio carrier and the upper end of the allowed
spectrum space (Figure 5.4). The third carrier in the television sig-
nal is the color subcarrier, which will be discussed in detail in the
following chapter.

Satellites