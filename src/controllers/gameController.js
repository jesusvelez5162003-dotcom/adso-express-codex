const {
  gameData,
  gallery,
  platforms,
  earlyAccessBenefits
} = require('../data/gameData');
const { success } = require('../utils/httpResponses');

function withAbsoluteAssetUrls(req, item) {
  const baseUrl = `${req.protocol}://${req.get('host')}`;

  if (item.image) {
    return {
      ...item,
      imageUrl: `${baseUrl}${item.image}`
    };
  }

  return item;
}

function getGameInfo(req, res) {
  const baseUrl = `${req.protocol}://${req.get('host')}`;

  return success(res, 200, 'Informacion principal de Away.', {
    ...gameData,
    assetUrls: {
      logo: `${baseUrl}${gameData.assets.logo}`,
      background: `${baseUrl}${gameData.assets.background}`
    }
  });
}

function getGallery(req, res) {
  return success(
    res,
    200,
    'Galeria de Away.',
    gallery.map((item) => withAbsoluteAssetUrls(req, item))
  );
}

function getPlatforms(req, res) {
  return success(res, 200, 'Plataformas planeadas para Away.', platforms);
}

function getEarlyAccess(req, res) {
  return success(res, 200, 'Beneficios del early access.', earlyAccessBenefits);
}

module.exports = {
  getGameInfo,
  getGallery,
  getPlatforms,
  getEarlyAccess
};
