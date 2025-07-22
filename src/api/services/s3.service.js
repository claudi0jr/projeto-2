const AWS = require('aws-sdk');

const s3 = new AWS.S3();

async function uploadToS3(data) {
  const bucketName = process.env.S3_BUCKET_NAME;

  if (!bucketName) {
    throw new Error(
      'O nome do bucket S3 (S3_BUCKET_NAME) não está definido nas variáveis de ambiente.'
    );
  }

  const params = {
    Bucket: bucketName,
    Key: `feed-${Date.now()}.json`,
    Body: JSON.stringify(data, null, 2),
    ContentType: 'application/json',
  };

  try {
    console.log(`Iniciando upload para o bucket: ${bucketName}`);
    const result = await s3.upload(params).promise();
    console.log('Upload para o S3 concluído com sucesso:', result.Location);
    return {
      message: 'Arquivo salvo no S3 com sucesso!',
      location: result.Location,
    };
  } catch (error) {
    console.error('Erro ao fazer upload para o S3:', error);
    throw new Error('Falha ao salvar o arquivo no S3.');
  }
}

module.exports = {
  uploadToS3,
};
