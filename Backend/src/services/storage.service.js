// import ImageKit from '@imagekit/nodejs';

const ImageKit = require('@imagekit/nodejs');

const imageKit = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY, // This is the default and can be omitted
});

const uploadFile = async (buffer) => {
    const response = await imageKit.files.upload({
      file: buffer.toString('base64'),
      fileName: 'image.jpg',
    }); //uploading the file to imagekit and getting the url in response
    return response;
} //function to upload the file to imagekit and get the url in response


module.exports = uploadFile;