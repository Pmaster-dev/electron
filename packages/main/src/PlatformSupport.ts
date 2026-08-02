import {platform} from 'node:process';

type SupportLevel = 'tested' | 'experimental' | 'unsupported';

type PlatformSupport = {
  platform: string;
  supportLevel: SupportLevel;
  canRunDevelopment: boolean;
  canRunCompiledApp: boolean;
  canBuildInstallers: boolean;
};

const PLATFORM_SUPPORT: Record<string, Omit<PlatformSupport, 'platform'>> = {
  win32: {
    supportLevel: 'tested',
    canRunDevelopment: true,
    canRunCompiledApp: true,
    canBuildInstallers: true,
  },
  darwin: {
    supportLevel: 'tested',
    canRunDevelopment: true,
    canRunCompiledApp: true,
    canBuildInstallers: true,
  },
  linux: {
    supportLevel: 'tested',
    canRunDevelopment: true,
    canRunCompiledApp: true,
    canBuildInstallers: true,
  },
  freebsd: {
    supportLevel: 'experimental',
    canRunDevelopment: true,
    canRunCompiledApp: true,
    canBuildInstallers: false,
  },
};

export function getPlatformSupportInfo(currentPlatform = platform): PlatformSupport {
  const support = PLATFORM_SUPPORT[currentPlatform];

  if (support) {
    return {
      platform: currentPlatform,
      ...support,
    };
  }

  return {
    platform: currentPlatform,
    supportLevel: 'unsupported',
    canRunDevelopment: false,
    canRunCompiledApp: false,
    canBuildInstallers: false,
  };
}

export function printPlatformSupportInfo() {
  const info = getPlatformSupportInfo();

  if (info.supportLevel === 'experimental') {
    console.warn(
      `[platform:${info.platform}] Experimental support. Development/runtime may work, but installer packaging is not supported.`,
    );
  }

  if (info.supportLevel === 'unsupported') {
    console.warn(
      `[platform:${info.platform}] Unsupported platform. This template is tested only on Windows, macOS, and Linux.`,
    );
  }
}
