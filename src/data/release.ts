import { fetchRelease, repository } from './release-asset';
import { versions } from './versions';

export const series = versions.find((version) => version.current)?.name ?? 'v27';
const knownVersion = '27.0.0';

const release = await fetchRelease(series).catch((error) => {
	console.warn(`[release] Using Erebus ${knownVersion}: ${error}`);
	return {
		version: knownVersion,
		url: `https://github.com/${repository}/releases/download/v${knownVersion}/Erebus-${knownVersion}-Webots-R2025a.zip`,
	};
});

export const latestVersion = release.version;
export const downloadUrl = release.url;
