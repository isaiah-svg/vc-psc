import { ApiResponse, League, Team, SportEvent, LiveScore, Player } from '../types';

const BASE_URL = 'https://www.thesportsdb.com/api/v2/json';
const API_KEY = '3'; // Public test key for V2

async function fetchFromApi < T > (endpoint: string): Promise < ApiResponse < T >> {
    try {
        // Append API key as query parameter instead of header to bypass browser CORS preflight issues
        const separator = endpoint.includes('?') ? '&' : '?';
        const url = `${BASE_URL}${endpoint}${separator}key=${API_KEY}`;

        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Accept': 'application/json'
            }
        });

        if (!response.ok) return {};
        return await response.json();
    } catch (error) {
        // Graceful fallback: The UI will rely on CUSTOM_DATA if the network is down
        console.warn(`Sports API Sync Paused: Using local data for ${endpoint}`);
        return {};
    }
}

export const SportsApi = {
    searchLeagues: (name: string) =>
        fetchFromApi < League > (`/search/league/${encodeURIComponent(name.replace(/\s+/g, '_'))}`),

    searchTeams: (name: string) =>
        fetchFromApi < Team > (`/search/team/${encodeURIComponent(name.replace(/\s+/g, '_'))}`),

    getLeagueDetails: (id: string) =>
        fetchFromApi < League > (`/lookup/league/${id}`),

    getTeamDetails: (id: string) =>
        fetchFromApi < Team > (`/lookup/team/${id}`),

    getTeamsInLeague: (id: string) =>
        fetchFromApi < Team > (`/list/teams/${id}`),

    getLeagueScheduleNext: (id: string) =>
        fetchFromApi < SportEvent > (`/schedule/next/league/${id}`),

    getLeagueSchedulePrevious: (id: string) =>
        fetchFromApi < SportEvent > (`/schedule/previous/league/${id}`),

    getTeamScheduleNext: (id: string) =>
        fetchFromApi < SportEvent > (`/schedule/next/team/${id}`),

    getTeamSchedulePrevious: (id: string) =>
        fetchFromApi < SportEvent > (`/schedule/previous/team/${id}`),

    getLiveScores: (sport: string = 'soccer') =>
        fetchFromApi < LiveScore > (`/livescore/${sport}`),

    getAllLeagues: () =>
        fetchFromApi < League > ('/all/leagues'),

    getTeamPlayers: (teamId: string) =>
        fetchFromApi < Player > (`/list/players/${teamId}`),

    getPlayerDetails: (playerId: string) =>
        fetchFromApi < Player > (`/lookup/player/${playerId}`),
};