const { Plugin, Notice, requestUrl } = require('obsidian');

module.exports = class GiteaSync extends Plugin {
    settings = {
        giteaUrl: 'http://160.170.10.101:3000',
        accessToken: 'ed46355fe477586810be10197de9e50c2cbb3bf0',
        repoOwner: 'oflandernorth',
        repoName: 'PKM',
        branch: 'main'
    };
    syncState = {};

    async onload() {
        console.log("Gitea Sync plugin loaded");
        
        // Existing command: sync only changed files
        this.addCommand({
            id: 'sync-all',
            name: 'Sync all changed notes',
            callback: async () => {
                const allFiles = this.app.vault.getFiles();
                let changedCount = 0;
                for (const file of allFiles) {
                    const content = await this.app.vault.read(file);
                    const currentHash = await this.computeHash(content);
                    if (currentHash !== this.syncState[file.path]) {
                        const success = await this.pushOneFile(file, content);
                        if (success) {
                            this.syncState[file.path] = currentHash;
                            changedCount++;
                        }
                    }
                }
                await this.saveSyncState();
                new Notice(`Synced ${changedCount} changed files`);
            }
        });

        // NEW COMMAND: push all files (ignore hash, force push)
        this.addCommand({
            id: 'push-all',
            name: 'Push all files (force overwrite)',
            callback: async () => {
                const allFiles = this.app.vault.getFiles();
                let pushedCount = 0;
                for (const file of allFiles) {
                    const content = await this.app.vault.read(file);
                    const success = await this.pushOneFile(file, content);
                    if (success) {
                        const currentHash = await this.computeHash(content);
                        this.syncState[file.path] = currentHash;
                        pushedCount++;
                    }
                }
                await this.saveSyncState();
                new Notice(`Pushed ${pushedCount} files to Gitea (force overwrite)`);
            }
        });

        await this.loadSyncState();
        console.log('Sync state loaded', this.syncState);
    }

    async pushOneFile(file, content) {
        const { giteaUrl, accessToken, repoOwner, repoName, branch } = this.settings;
        const apiUrl = `${giteaUrl}/api/v1/repos/${repoOwner}/${repoName}/contents/${encodeURIComponent(file.path)}`;
        const encodedContent = btoa(unescape(encodeURIComponent(content)));
        
        let fileSha = null;
        let fileExists = false;

        try {
            const getResponse = await requestUrl({
                url: apiUrl,
                method: 'GET',
                headers: {
                    'Authorization': `token ${accessToken}`
                }
            });
            if (getResponse.status === 200) {
                fileExists = true;
                fileSha = getResponse.json.sha;
                console.log(`File exists, SHA ${fileSha}`);
            }
        } catch (err) {
            if (err.status === 404) {
                console.log(`File does not exist yet: ${file.path}`);
            } else {
                console.error(`Error checking file existence: ${err.message}`);
                return false;
            }
        }

        const requestBody = {
            content: encodedContent,
            message: `Sync ${file.path} from obsidian`,
            branch: branch
        };
        if (fileExists) {
            requestBody.sha = fileSha;
        }

        const method = fileExists ? 'PUT' : 'POST';

        try {
            const response = await requestUrl({
                url: apiUrl,
                method: method,
                headers: {
                    'Authorization': `token ${accessToken}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(requestBody)
            });
            const expectedStatus = fileExists ? 200 : 201;
            if (response.status === expectedStatus) {
                console.log(`Succeeded: ${file.path}`);
                return true;
            } else {
                console.log(`Unexpected status ${response.status} for ${file.path}`);
                return false;
            }
        } catch (err) {
            console.error(`Request failed for this file ${file.path}: `, err);
            return false;
        }
    }

    async loadSyncState() {
        const data = await this.loadData();
        if (data && data.syncState) {
            this.syncState = data.syncState;
        }
    }

    async saveSyncState() {
        await this.saveData({ syncState: this.syncState });
    }

    async computeHash(content) {
        const encoder = new TextEncoder();
        const data = encoder.encode(content);
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
        return hashHex;
    }
};