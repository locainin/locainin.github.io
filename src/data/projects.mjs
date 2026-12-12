// The capability query includes 4:4:4 RGB and a level 3.1 decoding budget
export const projectVideoType = 'video/webm; codecs="vp09.01.31.08.03.02.02.00.01"';

// Project records keep repository links and display copy consistent across pages
export const projects = [
  {
    slug: 'witnesslane',
    iconPath: 'M1 6h4l6 8h4M1 14h4l6-8h4M15 4l3 2-3 2M15 12l3 2-3 2',
    title: 'WitnessLane',
    repository: 'WitnessLane',
    category: 'Systems debugging',
    description: 'A debugger for programs that mix C and Rust. Replay a run, follow a deadlock across threads, or jump to the line that read freed memory.',
    stack: ['Rust', 'C', 'LLVM', 'TypeScript'],
    home: true,
  },
  {
    slug: 'unixnotis',
    iconPath: 'M3 14h14l-2-3V8a5 5 0 0 0-10 0v3zM8 17q2 2 4 0M10 2v1',
    title: 'UnixNotis',
    repository: 'UnixNotis',
    category: 'Linux desktop',
    description: 'A Wayland notification daemon and control center for Hyprland. Media controls and event-driven widgets, in one place.',
    stack: ['Rust', 'GTK4', 'Wayland'],
    home: true,
  },
  {
    slug: 'inplainsight',
    iconPath: 'M2 3h16v14H2zM2 14l5-5 4 4 3-3 4 4M13 7h.5',
    title: 'InPlainSight',
    repository: 'InPlainSight',
    category: 'Image steganography',
    description: 'A small secret, a very normal-looking image. Encrypted data tucked into RGB values, with a C CLI and a Rust GTK4 interface.',
    stack: ['C', 'Rust', 'GTK4'],
    home: true,
    media: {
      animation: 'assets/stego/inplainsight.gif', video: 'assets/stego/inplainsight.webm', poster: 'assets/stego/poster.webp', width: 960, height: 680,
      type: projectVideoType,
      alt: "A note becomes encrypted data, then tiny changes to an image's RGB channel bits",
      description: 'A note becomes encrypted data. A magnified pixel shows a red value changing from 176 to 177. A sliding comparison reveals the same skyline after the example writes.',
    },
  },
  {
    slug: 'protoninformer',
    iconPath: 'M3 5l5 5-5 5M10 15h7',
    title: 'ProtonInformer',
    repository: 'ProtonInformer',
    category: 'Linux tools',
    description: 'A Linux-native CLI for loading Windows DLLs into Proton and Wine processes, with target discovery and PE validation.',
    stack: ['Rust'],
    home: true,
    media: {
      animation: 'assets/proton/protoninformer.gif', video: 'assets/proton/protoninformer.webm', poster: 'assets/proton/poster.webp', width: 720, height: 480,
      type: projectVideoType,
      alt: 'A sample Proton session from target discovery to verification',
      description: 'Five illustrated stages show target selection, architecture matching, a request, a change in the module list and a comparison of the two paths.',
    },
  },
  {
    slug: 'data-structures-and-algorithms',
    iconPath: 'M10 5v4m-6 4V9h12v4M8 1h4v4H8zM2 13h4v5H2zm12 0h4v5h-4z',
    title: 'Data Structures & Algorithms',
    repository: 'Data-Structures-and-Algorithms',
    category: 'C++ examples',
    description: 'Explore data structures and algorithms in a browser dashboard or from the command line.',
    stack: ['C++'],
  },
];
