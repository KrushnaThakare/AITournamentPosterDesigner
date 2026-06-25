import { Injectable } from '@nestjs/common';
import type { GeneratedCaptions, CaptionRequest } from '@studio/shared';

@Injectable()
export class CaptionsService {
  generate(request: CaptionRequest): GeneratedCaptions {
    const { moduleType, data } = request;
    const tournamentName = (data.tournament as Record<string, unknown>)?.name || 'Tournament';
    const playerName = (data.player as Record<string, unknown>)?.name || 'Player';
    const teamName = (data.team as Record<string, unknown>)?.name || 'Team';

    const baseMessage = this.getBaseMessage(moduleType, {
      tournamentName: String(tournamentName),
      playerName: String(playerName),
      teamName: String(teamName),
      data,
    });

    const hashtags = [
      `#${String(tournamentName).replace(/\s+/g, '')}`,
      '#Cricket',
      '#Tournament',
      '#Sports',
      '#GameDay',
    ];

    return {
      instagram: `${baseMessage.exciting}\n\n${hashtags.join(' ')}`,
      facebook: baseMessage.long,
      whatsapp: baseMessage.short,
      twitter: `${baseMessage.short} ${hashtags.slice(0, 3).join(' ')}`,
      linkedin: baseMessage.professional,
      hashtags,
      emojis: '🏏🔥🏆',
      short: baseMessage.short,
      long: baseMessage.long,
      professional: baseMessage.professional,
      exciting: baseMessage.exciting,
      english: baseMessage.long,
      hindi: `${playerName} ने शानदार प्रदर्शन किया! ${tournamentName} में जबरदस्त एक्शन! 🏏`,
      marathi: `${playerName} ने अप्रतिम कामगिरी केली! ${tournamentName} मध्ये उत्साहाचा अविरत प्रवाह! 🏏`,
    };
  }

  private getBaseMessage(
    moduleType: string,
    ctx: { tournamentName: string; playerName: string; teamName: string; data: Record<string, unknown> },
  ) {
    const messages: Record<string, { short: string; long: string; professional: string; exciting: string }> = {
      player_sold: {
        short: `🔥 ${ctx.playerName} SOLD to ${ctx.teamName}!`,
        long: `Breaking: ${ctx.playerName} has been acquired by ${ctx.teamName} in the ${ctx.tournamentName} auction! A stellar addition to the squad. Stay tuned for more auction action!`,
        professional: `${ctx.playerName} joins ${ctx.teamName} in the ${ctx.tournamentName} player auction.`,
        exciting: `BOOM! 💥 ${ctx.playerName} is OFFICIALLY a ${ctx.teamName} player! What a pick! The crowd goes WILD! 🎉`,
      },
      squad: {
        short: `${ctx.teamName} squad is HERE! 👥`,
        long: `The complete ${ctx.teamName} squad for ${ctx.tournamentName} has been revealed! Meet the warriors who will battle for glory.`,
        professional: `${ctx.teamName} announces their official squad for ${ctx.tournamentName}.`,
        exciting: `SQUAD REVEALED! 🔥 ${ctx.teamName} is READY TO DOMINATE ${ctx.tournamentName}! Who's your favorite? 👇`,
      },
      champion: {
        short: `🏆 ${ctx.teamName} ARE THE CHAMPIONS!`,
        long: `Congratulations to ${ctx.teamName} for winning ${ctx.tournamentName}! An incredible journey culminating in championship glory.`,
        professional: `${ctx.teamName} crowned champions of ${ctx.tournamentName}.`,
        exciting: `CHAMPIONS! 🏆👑 ${ctx.teamName} HAVE DONE IT! ${ctx.tournamentName} belongs to them! LEGENDARY! 🎉🔥`,
      },
    };

    return messages[moduleType] || {
      short: `${ctx.tournamentName} - Don't miss the action!`,
      long: `Exciting updates from ${ctx.tournamentName}! Follow us for live updates, highlights, and exclusive content.`,
      professional: `Latest update from ${ctx.tournamentName}.`,
      exciting: `IT'S GO TIME! 🔥 ${ctx.tournamentName} is bringing the HEAT! Are you ready?! 🏏💪`,
    };
  }
}
