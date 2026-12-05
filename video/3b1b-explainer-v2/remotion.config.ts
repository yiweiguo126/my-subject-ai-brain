import { Config } from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
Config.setBrowserExecutable(undefined); // 用 Remotion 自带 headless shell
Config.setChromiumOpenGlRenderer('angle');
