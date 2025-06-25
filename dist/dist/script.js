let scene, camera, renderer, controls;
let fishModels = [];
let currentFishIndex = 0;
let isRotating = true;
let lastInteractionTime = Date.now();
const ROTATION_RESET_TIMEOUT = 3000; // 3 секунды бездействия

let clock = new THREE.Clock();

function degToRad(degrees) {
    return degrees * (Math.PI / 180);
}

// Данные о рыбах
const fishData = [
    {
        name: "Горбуша",
        description: "Горбуша - наиболее многочисленный вид тихоокеанских лососей. Обитает в северных водах Тихого океана...",
        more_details_link: "https://ru.wikipedia.org/wiki/%D0%93%D0%BE%D1%80%D0%B1%D1%83%D1%88%D0%B0",
        modelPath: 'models/горбуша/горбуша.glb',
        textures: {
            baseColor: 'models/горбуша/DefaultMaterial_BaseColor.png',
            metallic: 'models/горбуша/DefaultMaterial_Metallic.png',
            roughness: 'models/горбуша/DefaultMaterial_Roughness.png',
        },
        scale: 1,
        position: [0, 0, 0],
        rotation: [0, 0, 0],
        metalness: 0.5,
        roughness: 0.5
    },
    {
        name: "Треска",
        description: "Треска — ценная промысловая рыба семейства тресковых. Обитает в холодных водах Атлантического и Тихого океанов. ",
        more_details_link: "https://ru.wikipedia.org/wiki/%D0%A2%D1%80%D0%B5%D1%81%D0%BA%D0%B8",
        modelPath: 'models/треска/треска.glb',
        textures: {
            baseColor: 'models/треска/DefaultMaterial_BaseColor.png',
            metallic: 'models/треска/DefaultMaterial_Metallic.png',
            roughness: 'models/треска/DefaultMaterial_Roughness.png',
        },
        scale: 1,
        position: [0, -1.5, 0],
        rotation: [0, degToRad(180), 0],
        metalness: 0.5,
        roughness: 0.5
    },
    {
        name: "Кета",
        description: "Кета - второй по численности вид тихоокеанских лососей. Имеет серебристую окраску с темными полосами...",
        more_details_link: "https://ru.wikipedia.org/wiki/%D0%9A%D0%B5%D1%82%D0%B0",
        modelPath: 'models/кета/кета.glb',
        textures: {
            baseColor: 'models/кета/DefaultMaterial_BaseColor.png',
            metallic: 'models/кета/DefaultMaterial_Metallic.png',
            roughness: 'models/кета/DefaultMaterial_Roughness.png',
        },
        scale: 1,
        position: [0, -1.5, 0],
        rotation: [0, degToRad(180), 0],
        metalness: 0.5,
        roughness: 0.5
    },
    {
        name: "Нерка",
        description: "Нерка (красная) известна ярко-красным цветом мяса. Обитает у берегов Камчатки и Аляски...",
        more_details_link: "https://ru.wikipedia.org/wiki/%D0%9D%D0%B5%D1%80%D0%BA%D0%B0",
        modelPath: 'models/нерка/нерка.glb',
        textures: {
            baseColor: 'models/нерка/DefaultMaterial_BaseColor.png',
            metallic: 'models/нерка/DefaultMaterial_Metallic.png',
            roughness: 'models/нерка/DefaultMaterial_Roughness.png',
        },
        scale: 1,
        position: [0, 0, 0],
        rotation: [0, 0, 0],
        metalness: 0.5,
        roughness: 0.5
    },
    /*{
        name: "Терпуг",
        description: "Терпуг (зубастый окунь) — хищная морская рыба семейства терпуговых. Обитает в северной части Тихого океана, встречается у берегов Камчатки, Сахалина и Курильских островов...",
        more_details_link: "https://d",
        modelPath: 'models/терпуг/терпуг.glb',
        textures: {
            baseColor: 'models/терпуг/DefaultMaterial_BaseColor.1001 терпуг.png',
            metallic: 'models/терпуг/DefaultMaterial_Metallic.1001 терпуг .png',
            roughness: 'models/терпуг/DefaultMaterial_Roughness.1001 терпуг.png',
        },
        scale: 1,
        position: [0, -1.5, 0],
        rotation: [0, degToRad(180), 0],
        metalness: 0.5,
        roughness: 0.5
    },
    {
        name: "Чавыча",
        description: "Королевский лосось - самый крупный представитель тихоокеанских лососей. Может достигать 1,5 м в длину и 60 кг веса...",
        more_details_link: "https://d",
        modelPath: 'models/чавыча/чавыча.glb',
        textures: {
            flipY: false,
            flipX: false,
            baseColor: 'models/чавыча/DefaultMaterial_BaseColor.1001.png',
            metallic: 'models/чавыча/DefaultMaterial_Metallic.1001.png',
            roughness: 'models/чавыча/DefaultMaterial_Roughness.1001.png',
        },
        scale: 1,
        position: [0, -1.5, 0],
        rotation: [0, degToRad(180), 0],
        metalness: 0.5,
        roughness: 0.5
    },*/
    {
        name: "Кижуч",
        description: "Кижуч называют 'серебряным лососем' за блестящую чешую. Особенно распространен у берегов Сахалина и Курильских островов...",
        more_details_link: "https://ru.wikipedia.org/wiki/%D0%9A%D0%B8%D0%B6%D1%83%D1%87",
        modelPath: 'models/кижуч/кижуч.glb',
        textures: {
            flipY: false,
            baseColor: 'models/кижуч/DefaultMaterial_BaseColor.png',
            metallic: 'models/кижуч/DefaultMaterial_Metallic.png',
            roughness: 'models/кижуч/DefaultMaterial_Roughness.png',
        },
        scale: 1,
        position: [0, -1.5, 0],
        rotation: [0, degToRad(180), 0],
        metalness: 0.5,
        roughness: 0.5
    },
];

// Инициализация сцены
function init() {
    // Создание сцены
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0);
    scene.background = new THREE.Color('#1379c2');
    // Создание камеры
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    // Создание рендерера
    renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance"
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.physicallyCorrectLights = true; // закоментировать, если нужно больше яркости

    document.getElementById('canvas-container').appendChild(renderer.domElement);

    // Добавление освещения
    const ambientLight = new THREE.AmbientLight(0x404040);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
    directionalLight.position.set(1, 1, 1);
    directionalLight.castShadow = false; // OR true
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    scene.add(directionalLight);

    const directionalLight1 = new THREE.DirectionalLight(0xffffff, 2);
    directionalLight1.position.set(-1, 1, -1);
    directionalLight1.castShadow = false; // OR true
    directionalLight1.shadow.mapSize.width = 2048;
    directionalLight1.shadow.mapSize.height = 2048;
    scene.add(directionalLight1);

    // Создание OrbitControls
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.screenSpacePanning = false;
    controls.minDistance = 2;
    controls.maxDistance = 10;

    // Обработчик изменения размера окна
    window.addEventListener('resize', onWindowResize, false);

    // Обработчики событий для кнопок
    setupEventListeners();

    // Начало анимации
    animate();
}

// Загрузка 3D моделей рыб в формате GLB
function loadFishModels() {
    const loadingBar = document.getElementById('loading-bar');
    const loadingProgress = document.getElementById('loading-progress');
    const loadingText = document.getElementById('loading-text');

    loadingBar.style.display = 'block';
    loadingText.style.display = 'block';

    const gltfLoader = new THREE.GLTFLoader();
    const textureLoader = new THREE.TextureLoader();
    textureLoader.setCrossOrigin('anonymous');

    const totalModels = fishData.length;
    let loadedModels = 0;

    fishData.forEach((fish, index) => {
        const fishGroup = new THREE.Group();
        fishGroup.visible = false;
        scene.add(fishGroup);

        // Загружаем все текстуры для текущей модели
        const texturePromises = [];
        const textures = {};

        // Загрузка BaseColor (Albedo)
        if (fish.textures.baseColor) {
            texturePromises.push(new Promise((resolve) => {
                textures.baseColor = textureLoader.load(
                    fish.textures.baseColor,
                    (tex) => {
                        tex.encoding = THREE.sRGBEncoding;
                        tex.flipY = fish.textures.flipY;
                        tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
                        resolve();
                    },
                    undefined,
                    (err) => console.error('Error loading BaseColor:', err)
                );
            }));
        }

        // Загрузка Normal Map
        if (fish.textures.normal) {
            texturePromises.push(new Promise((resolve) => {
                textures.normal = textureLoader.load(
                    fish.textures.normal,
                    (tex) => {
                        tex.flipY = fish.textures.flipY;
                        tex.flipX = fish.textures.flipX;
                        tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
                        resolve();
                    },
                    undefined,
                    (err) => console.error('Error loading Normal:', err)
                );
            }));
        }

        // Загрузка Metallic
        if (fish.textures.metallic) {
            texturePromises.push(new Promise((resolve) => {
                textures.metallic = textureLoader.load(
                    fish.textures.metallic,
                    (tex) => {
                        tex.flipY = fish.textures.flipY;
                        tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
                        resolve();
                    },
                    undefined,
                    (err) => console.error('Error loading Metallic:', err)
                );
            }));
        }

        // Загрузка Roughness
        if (fish.textures.roughness) {
            texturePromises.push(new Promise((resolve) => {
                textures.roughness = textureLoader.load(
                    fish.textures.roughness,
                    (tex) => {
                        tex.flipY = fish.textures.flipY;
                        tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
                        resolve();
                    },
                    undefined,
                    (err) => console.error('Error loading Roughness:', err)
                );
            }));
        }

        // Ждем загрузки всех текстур, затем загружаем модель
        Promise.all(texturePromises).then(() => {
            gltfLoader.load(
                fish.modelPath,
                (gltf) => {
                    const model = gltf.scene;

                    // Применяем трансформации
                    model.scale.set(fish.scale, fish.scale, fish.scale);
                    model.position.set(...fish.position);
                    model.rotation.set(...fish.rotation);

                    // Применяем материалы с текстурами
                    model.traverse((child) => {
                        if (child.isMesh) {
                            if (child.isMesh) {
                                // Сохраняем оригинальный материал
                                const originalMaterial = child.material;

                                // Создаем новый материал, копируя важные свойства из оригинального
                                const newMaterial = new THREE.MeshStandardMaterial({
                                    map: textures.baseColor || originalMaterial.map,
                                    normalMap: textures.normal || originalMaterial.normalMap,
                                    metalnessMap: textures.metallic || originalMaterial.metalnessMap,
                                    roughnessMap: textures.roughness || originalMaterial.roughnessMap,
                                    skinning: originalMaterial.skinning, // Важно для анимации
                                    morphTargets: originalMaterial.morphTargets, // Важно для морфинговой анимации
                                    morphNormals: originalMaterial.morphNormals,
                                    metalness: fish.metalness !== undefined ? fish.metalness : originalMaterial.metalness,
                                    roughness: fish.roughness !== undefined ? fish.roughness : originalMaterial.roughness
                                });

                                // Копируем другие важные свойства
                                if (originalMaterial.skinning) {
                                    newMaterial.skinning = true; // Включаем skinning для анимации
                                }

                                // Заменяем материал
                                child.material = newMaterial;
                                child.castShadow = true;
                                child.receiveShadow = true;
                            }

                            child.castShadow = true;
                            child.receiveShadow = true;
                        }
                    });

                    // Настройка анимации
                    if (gltf.animations && gltf.animations.length > 0) {
                        console.log("Animations found:", gltf.animations.length);
                        const mixer = new THREE.AnimationMixer(model);
                        fishGroup.userData = {
                            animationMixer: mixer,
                            animations: gltf.animations
                        };

                        // Проигрываем первую анимацию
                        const action = mixer.clipAction(gltf.animations[0]);
                        action.play();
                    } else {
                        console.warn("No animations found in the model");
                    }
                    // Настройка полезной нагрузки (доп. инфы)
                    fishGroup.userData.name = fish.name;
                    fishGroup.userData.modelPath = fish.modelPath;
                    fishGroup.userData.description = fish.description;
                    fishGroup.userData.link = fish.more_details_link;


                    fishGroup.add(model);
                    fishModels.push(fishGroup);

                    // Обновляем прогресс загрузки
                    loadedModels++;
                    loadingProgress.style.width = `${(loadedModels / totalModels) * 100}%`;

                    if (loadedModels === totalModels) {
                        loadingBar.style.display = 'none';
                        loadingText.style.display = 'none';
                        showFish(currentFishIndex);
                        document.getElementById('start-button').disabled = false;
                    }
                },
                (xhr) => {
                    const progress = ((loadedModels + xhr.loaded / xhr.total) / totalModels) * 100;
                    loadingProgress.style.width = `${progress}%`;
                },
                (error) => {
                    console.error('Error loading GLB:', error);
                    //createPlaceholder(fishGroup, textures);
                    checkCompletion();
                }
            );
        }).catch((error) => {
            console.error('Error loading textures:', error);
            //createPlaceholder(fishGroup, textures);
            checkCompletion();
        });

        function createPlaceholder(group, tex) {
            const geometry = new THREE.BoxGeometry(1, 1, 1);
            const material = new THREE.MeshPhongMaterial({
                map: tex.baseColor || null,
                color: tex.baseColor ? 0xFFFFFF : 0xFF0000,
                wireframe: !tex.baseColor,
                depthTest: true,
                depthWrite: false,
                polygonOffset: true,
                polygonOffsetFactor: - 4,
            });
            const placeholder = new THREE.Mesh(geometry, material);
            group.add(placeholder);
            fishModels.push(group);
        }

        function checkCompletion() {
            loadedModels++;
            if (loadedModels === totalModels) {
                loadingBar.style.display = 'none';
                loadingText.style.display = 'none';
                showFish(currentFishIndex);
                document.getElementById('start-button').disabled = false;
            }
        }
    });
}

// Показать рыбу по индексу
function showFish(index) {
    // Скрыть все модели
    fishModels.forEach(fish => {
        fish.visible = false;
        // Остановить анимации для скрытых моделей
        if (fish.userData?.animationMixer) {
            fish.userData.animationMixer.stopAllAction();
        }
    });

    // Показать выбранную модель
    if (fishModels[index]) {
        fishModels[index].visible = true;

        // Запустить анимацию для текущей модели
        if (fishModels[index].userData?.animationMixer && fishModels[index].userData.animations?.length > 0) {
            const mixer = fishModels[index].userData.animationMixer;
            const clips = fishModels[index].userData.animations;

            // Остановить все текущие анимации
            mixer.stopAllAction();

            // Запустить первую анимацию
            const action = mixer.clipAction(clips[0]);
            action.play();
        }
    }

    // Обновить информацию о рыбе

    updateFishInfo(index);

    // Сбросить положение камеры
    resetCameraPosition();

    // Зафиксировать время последнего взаимодействия
    lastInteractionTime = Date.now();
    isRotating = true;
}

// Обновить информацию о рыбе
function updateFishInfo(index) {
    const nameElement = document.getElementById('fish-name');
    const descElement = document.getElementById('fish-description');
    const detailsElement = document.getElementById('more-details-link');
    if (fishData[index]) {
        //console.log(fishModels[index].userData.name, fishModels[index].userData.modelPath)

        nameElement.textContent = fishModels[index].userData.name;
        descElement.textContent = fishModels[index].userData.description;
        detailsElement.setAttribute('href', fishModels[index].userData.link);
        //sconsole.log(nameElement.textContent, descElement.textContent)
    }
}

// Сбросить положение камеры
function resetCameraPosition() {
    controls.reset();
    camera.position.z = 5;
}

// Обработчик изменения размера окна
function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// Настройка обработчиков событий
function setupEventListeners() {
    // Обработчик событий для кнопки "Старт"
    const startButton = document.getElementById('start-button');
    startButton.disabled = true;
    startButton.addEventListener('click', function () {
        document.getElementById('canvas-container').style.display = 'block';
        document.getElementById('left-button').style.display = 'block';
        document.getElementById('right-button').style.display = 'block';
        document.getElementById('start-container').style.display = 'none';

        // Показать информацию о рыбе
        const infoElement = document.getElementById('fish-info');
        infoElement.classList.add("fish-info-show");
        // Показать первую рыбу

        showFish(currentFishIndex);
    });

    // Обработчики событий для кнопок "Влево" и "Вправо"
    document.getElementById('left-button').addEventListener('click', function () {
        currentFishIndex = (currentFishIndex - 1 + fishModels.length) % fishModels.length;
        showFish(currentFishIndex);
    });

    document.getElementById('right-button').addEventListener('click', function () {
        currentFishIndex = (currentFishIndex + 1) % fishModels.length;
        showFish(currentFishIndex);
    });

    // Обработчик взаимодействия пользователя
    function handleUserInteraction() {
        lastInteractionTime = Date.now();
        isRotating = false;
    }

    window.addEventListener('mousedown', handleUserInteraction);
    window.addEventListener('mousemove', handleUserInteraction);
    window.addEventListener('touchstart', handleUserInteraction);
    window.addEventListener('keydown', handleUserInteraction);
}

// Основной цикл рендеринга
function animate() {
    requestAnimationFrame(animate);

    const delta = clock.getDelta();

    // Автоматическое вращение, если нет взаимодействия
    if (isRotating && fishModels[currentFishIndex]) {
        fishModels[currentFishIndex].rotation.y += 0.005;
    }

    // Обновление анимаций для текущей модели
    if (fishModels[currentFishIndex]?.userData?.animationMixer) {
        fishModels[currentFishIndex].userData.animationMixer.update(delta);
    }

    // Обновление OrbitControls
    controls.update();

    // Рендеринг сцены
    renderer.render(scene, camera);
}

// Инициализация приложения
init();
// Начать загрузку моделей после инициализации
loadFishModels();