// Shared by the static build and the browser so both select the same packaged release.
export const repository = 'robocup-junior/erebus';

interface Release {
	tag_name: string;
	draft: boolean;
	prerelease: boolean;
	assets: { name: string; browser_download_url: string }[];
}

export async function fetchRelease(series: string) {
	const response = await fetch(`https://api.github.com/repos/${repository}/releases?per_page=30`);
	if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
	const releases: Release[] = await response.json();
	for (const release of releases) {
		if (release.draft || release.prerelease || !release.tag_name.startsWith(`${series}.`)) continue;
		const asset = release.assets.find(({ name }) => /^Erebus-.*Webots-R2025a\.zip$/i.test(name));
		if (asset) return { version: release.tag_name.slice(1), url: asset.browser_download_url };
	}
	throw new Error(`No packaged ${series}.x release`);
}
